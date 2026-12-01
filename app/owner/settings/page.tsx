"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type CashierAccount = {
  id: string;
  full_name: string;
  email: string;
  created_at?: string;
};

type CashierFormState = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  showPassword: boolean;
  saving: boolean;
  error: string;
  success: string;
};

export default function OwnerSettingsPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [ownerId, setOwnerId] = useState("");
  const [initialOwnerEmail, setInitialOwnerEmail] = useState("");

  // Form state Akun Owner
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newOwnerPassword, setNewOwnerPassword] = useState("");
  const [confirmOwnerPassword, setConfirmOwnerPassword] = useState("");
  const [showOwnerPasswords, setShowOwnerPasswords] = useState(false);
  const [savingOwner, setSavingOwner] = useState(false);
  const [ownerError, setOwnerError] = useState("");
  const [ownerSuccess, setOwnerSuccess] = useState("");

  // State Akun Kasir
  const [cashiers, setCashiers] = useState<CashierAccount[]>([]);
  const [cashierForms, setCashierForms] = useState<
    Record<string, CashierFormState>
  >({});
  const [cashierLoadError, setCashierLoadError] = useState("");

  const loadSettingsData = useCallback(async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        router.replace("/login");
        return;
      }

      const user = session.user;

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .single();

      if (profileError || !profile || profile.role !== "owner") {
        router.replace("/login");
        return;
      }

      setOwnerId(user.id);
      setOwnerName(profile.full_name ?? "");
      setOwnerEmail(user.email ?? "");
      setInitialOwnerEmail(user.email ?? "");

      // Ambil data akun kasir melalui server API
      const response = await fetch("/api/owner/cashier-account", {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        setCashierLoadError(
          result.error || "Gagal memuat data akun kasir."
        );
      } else {
        const list: CashierAccount[] = result.cashiers ?? [];
        setCashiers(list);

        const initialForms: Record<string, CashierFormState> = {};
        list.forEach((c) => {
          initialForms[c.id] = {
            fullName: c.full_name,
            email: c.email,
            password: "",
            confirmPassword: "",
            showPassword: false,
            saving: false,
            error: "",
            success: "",
          };
        });
        setCashierForms(initialForms);
      }
    } catch (err) {
      console.error("Gagal memuat halaman pengaturan:", err);
      setCashierLoadError("Terjadi kesalahan saat memuat pengaturan akun.");
    } finally {
      setLoading(false);
    }
  }, [router, supabase]);

  useEffect(() => {
    void loadSettingsData();
  }, [loadSettingsData]);

  async function handleSaveOwner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOwnerError("");
    setOwnerSuccess("");

    const trimmedName = ownerName.trim();
    const trimmedEmail = ownerEmail.trim().toLowerCase();
    const isEmailChanged = trimmedEmail !== initialOwnerEmail.toLowerCase();
    const isPasswordChanged = newOwnerPassword.length > 0;

    if (!trimmedName) {
      setOwnerError("Nama pemilik/kantin tidak boleh kosong.");
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setOwnerError("Format email Owner tidak valid.");
      return;
    }

    if (isPasswordChanged) {
      if (newOwnerPassword.length < 6) {
        setOwnerError("Password baru Owner minimal 6 karakter.");
        return;
      }
      if (newOwnerPassword !== confirmOwnerPassword) {
        setOwnerError("Konfirmasi password baru Owner tidak cocok.");
        return;
      }
    }

    // Wajib verifikasi password lama jika mengubah email atau password Owner
    if ((isEmailChanged || isPasswordChanged) && !currentPassword) {
      setOwnerError(
        "Masukkan password saat ini untuk mengonfirmasi perubahan email atau password Owner."
      );
      return;
    }

    setSavingOwner(true);

    try {
      // 1. Verifikasi password saat ini bila email/password diubah
      if (isEmailChanged || isPasswordChanged) {
        const { error: verifyError } = await supabase.auth.signInWithPassword({
          email: initialOwnerEmail,
          password: currentPassword,
        });

        if (verifyError) {
          setOwnerError("Password saat ini salah.");
          setSavingOwner(false);
          return;
        }
      }

      // 2. Update nama di tabel profiles
      const { error: profileUpdateError } = await supabase
        .from("profiles")
        .update({ full_name: trimmedName })
        .eq("id", ownerId);

      if (profileUpdateError) {
        setOwnerError(
          `Gagal menyimpan nama profil: ${profileUpdateError.message}`
        );
        setSavingOwner(false);
        return;
      }

      // 3. Update email dan/atau password di Supabase Auth
      const statusNotes: string[] = ["Profil Owner berhasil disimpan."];

      if (isEmailChanged || isPasswordChanged) {
        const authPayload: { email?: string; password?: string } = {};
        if (isEmailChanged) authPayload.email = trimmedEmail;
        if (isPasswordChanged) authPayload.password = newOwnerPassword;

        const { error: authUpdateError } = await supabase.auth.updateUser(
          authPayload
        );

        if (authUpdateError) {
          setOwnerError(
            `Nama tersimpan, tetapi gagal memperbarui akun login: ${authUpdateError.message}`
          );
          setSavingOwner(false);
          return;
        }

        if (isEmailChanged) {
          statusNotes.push(
            "Permintaan ubah email diproses — cek kotak masuk email baru (dan lama jika aktif konfirmasi ganda) untuk konfirmasi."
          );
        }
        if (isPasswordChanged) {
          statusNotes.push("Password Owner berhasil diperbarui.");
        }
      }

      setCurrentPassword("");
      setNewOwnerPassword("");
      setConfirmOwnerPassword("");
      setOwnerSuccess(statusNotes.join(" "));
    } catch (err) {
      console.error("Error simpan akun owner:", err);
      setOwnerError("Terjadi kesalahan saat menyimpan pengaturan Owner.");
    } finally {
      setSavingOwner(false);
    }
  }

  function updateCashierField(
    cashierId: string,
    patch: Partial<CashierFormState>
  ) {
    setCashierForms((prev) => ({
      ...prev,
      [cashierId]: {
        ...prev[cashierId],
        ...patch,
      },
    }));
  }

  async function handleSaveCashier(
    event: FormEvent<HTMLFormElement>,
    cashierId: string
  ) {
    event.preventDefault();
    const form = cashierForms[cashierId];
    if (!form) return;

    updateCashierField(cashierId, { error: "", success: "" });

    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim().toLowerCase();

    if (!trimmedName) {
      updateCashierField(cashierId, {
        error: "Nama kasir tidak boleh kosong.",
      });
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      updateCashierField(cashierId, {
        error: "Format email kasir tidak valid.",
      });
      return;
    }

    if (form.password) {
      if (form.password.length < 6) {
        updateCashierField(cashierId, {
          error: "Password baru kasir minimal 6 karakter.",
        });
        return;
      }
      if (form.password !== form.confirmPassword) {
        updateCashierField(cashierId, {
          error: "Konfirmasi password baru kasir tidak cocok.",
        });
        return;
      }
    }

    updateCashierField(cashierId, { saving: true });

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/login");
        return;
      }

      const response = await fetch("/api/owner/cashier-account", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          cashierId,
          fullName: trimmedName,
          email: trimmedEmail,
          password: form.password || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        updateCashierField(cashierId, {
          saving: false,
          error: result.error || "Gagal memperbarui akun kasir.",
        });
        return;
      }

      updateCashierField(cashierId, {
        saving: false,
        fullName: result.cashier?.full_name ?? trimmedName,
        email: result.cashier?.email ?? trimmedEmail,
        password: "",
        confirmPassword: "",
        success:
          "Akun login kasir berhasil diperbarui dan langsung aktif digunakan.",
      });
    } catch (err) {
      console.error("Error simpan akun kasir:", err);
      updateCashierField(cashierId, {
        saving: false,
        error: "Terjadi kesalahan jaringan saat menyimpan akun kasir.",
      });
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-8 py-7 shadow-sm">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />
          <p className="text-sm font-medium text-slate-600">
            Memuat pengaturan akun...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900">
      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-emerald-100/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-lg font-bold text-white shadow-sm">
              <img
                src="/icons/logo.png"
                alt="Logo KantinKu"
                className="h-11 w-11 shrink-0 rounded-xl object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  Pengaturan Akun
                </h1>
                <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20 sm:inline-block">
                  Owner
                </span>
              </div>
              <p className="text-xs text-slate-500 sm:text-sm">
                Kelola email dan password login Owner serta Kasir
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/owner")}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Kembali</span>
          </button>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* KARTU 1: PENGATURAN AKUN OWNER */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                Akun Pemilik (Owner)
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
                Profil & Kredensial Login Owner
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Ubah nama tampilan, email login, atau password akun Owner Anda.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowOwnerPasswords((prev) => !prev)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {showOwnerPasswords
                ? "Sembunyikan Password"
                : "Tampilkan Password"}
            </button>
          </div>

          <form onSubmit={handleSaveOwner} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ownerName"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Nama Pemilik / Kantin
                </label>
                <input
                  id="ownerName"
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label
                  htmlFor="ownerEmail"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email Login Owner
                </label>
                <input
                  id="ownerEmail"
                  type="email"
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Keamanan & Ubah Password Owner (Opsional)
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Kosongkan kolom password baru jika tidak ingin mengganti
                password. Password saat ini wajib diisi apabila mengubah email
                atau password.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="currentPassword"
                    className="mb-1.5 block text-xs font-medium text-slate-700"
                  >
                    Password Saat Ini
                  </label>
                  <input
                    id="currentPassword"
                    type={showOwnerPasswords ? "text" : "password"}
                    placeholder="Wajib jika ubah email/password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newOwnerPassword"
                    className="mb-1.5 block text-xs font-medium text-slate-700"
                  >
                    Password Baru
                  </label>
                  <input
                    id="newOwnerPassword"
                    type={showOwnerPasswords ? "text" : "password"}
                    placeholder="Minimal 6 karakter"
                    value={newOwnerPassword}
                    onChange={(e) => setNewOwnerPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmOwnerPassword"
                    className="mb-1.5 block text-xs font-medium text-slate-700"
                  >
                    Ulangi Password Baru
                  </label>
                  <input
                    id="confirmOwnerPassword"
                    type={showOwnerPasswords ? "text" : "password"}
                    placeholder="Ketik ulang password baru"
                    value={confirmOwnerPassword}
                    onChange={(e) => setConfirmOwnerPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>
            </div>

            {ownerError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {ownerError}
              </div>
            )}

            {ownerSuccess && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {ownerSuccess}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingOwner}
                className="cursor-pointer rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingOwner ? "Menyimpan..." : "Simpan Perubahan Owner"}
              </button>
            </div>
          </form>
        </section>

        {/* KARTU 2: PENGATURAN AKUN KASIR */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-600/20">
              Akun Operasional Kasir
            </span>
            <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
              Kredensial Login Kasir
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ubah nama kasir, email login kasir, atau atur ulang password
              kasir secara langsung tanpa konfirmasi email lama.
            </p>
          </div>

          {cashierLoadError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {cashierLoadError}
            </div>
          ) : cashiers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
              Belum ada akun dengan role kasir terdaftar di database.
            </div>
          ) : (
            <div className="space-y-6">
              {cashiers.map((cashier, index) => {
                const form = cashierForms[cashier.id];
                if (!form) return null;

                return (
                  <form
                    key={cashier.id}
                    onSubmit={(e) => handleSaveCashier(e, cashier.id)}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">
                        {cashiers.length > 1
                          ? `Akun Kasir #${index + 1}`
                          : "Akun Kasir Utama"}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          updateCashierField(cashier.id, {
                            showPassword: !form.showPassword,
                          })
                        }
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
                      >
                        {form.showPassword
                          ? "Sembunyikan Password"
                          : "Tampilkan Password"}
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`cashier-name-${cashier.id}`}
                          className="mb-1.5 block text-xs font-medium text-slate-700"
                        >
                          Nama Kasir
                        </label>
                        <input
                          id={`cashier-name-${cashier.id}`}
                          type="text"
                          value={form.fullName}
                          onChange={(e) =>
                            updateCashierField(cashier.id, {
                              fullName: e.target.value,
                            })
                          }
                          required
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`cashier-email-${cashier.id}`}
                          className="mb-1.5 block text-xs font-medium text-slate-700"
                        >
                          Email Login Kasir
                        </label>
                        <input
                          id={`cashier-email-${cashier.id}`}
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            updateCashierField(cashier.id, {
                              email: e.target.value,
                            })
                          }
                          required
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`cashier-pass-${cashier.id}`}
                          className="mb-1.5 block text-xs font-medium text-slate-700"
                        >
                          Password Baru Kasir (Opsional)
                        </label>
                        <input
                          id={`cashier-pass-${cashier.id}`}
                          type={form.showPassword ? "text" : "password"}
                          placeholder="Kosongkan jika tetap"
                          value={form.password}
                          onChange={(e) =>
                            updateCashierField(cashier.id, {
                              password: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`cashier-confirm-${cashier.id}`}
                          className="mb-1.5 block text-xs font-medium text-slate-700"
                        >
                          Ulangi Password Baru Kasir
                        </label>
                        <input
                          id={`cashier-confirm-${cashier.id}`}
                          type={form.showPassword ? "text" : "password"}
                          placeholder="Ketik ulang password baru"
                          value={form.confirmPassword}
                          onChange={(e) =>
                            updateCashierField(cashier.id, {
                              confirmPassword: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                        />
                      </div>
                    </div>

                    {form.error && (
                      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                        {form.error}
                      </div>
                    )}

                    {form.success && (
                      <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
                        {form.success}
                      </div>
                    )}

                    <div className="mt-4 flex justify-end">
                      <button
                        type="submit"
                        disabled={form.saving}
                        className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                      >
                        {form.saving
                          ? "Menyimpan..."
                          : "Simpan Perubahan Akun Kasir"}
                      </button>
                    </div>
                  </form>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}