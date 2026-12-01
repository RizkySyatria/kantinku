import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

async function verifyOwner(request: NextRequest) {
  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) {
    return {
      error: NextResponse.json(
        {
          error:
            "Konfigurasi server belum lengkap (SUPABASE_SERVICE_ROLE_KEY belum diatur).",
        },
        { status: 500 }
      ),
    };
  }

  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;

  if (!token) {
    return {
      error: NextResponse.json(
        { error: "Sesi tidak valid. Silakan login ulang." },
        { status: 401 }
      ),
    };
  }

  const {
    data: { user },
    error: authError,
  } = await supabaseAdmin.auth.getUser(token);

  if (authError || !user) {
    return {
      error: NextResponse.json(
        { error: "Sesi berakhir atau tidak terautentikasi." },
        { status: 401 }
      ),
    };
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || profile.role !== "owner") {
    return {
      error: NextResponse.json(
        { error: "Akses ditolak. Hanya Owner yang dapat mengelola akun kasir." },
        { status: 403 }
      ),
    };
  }

  return { supabaseAdmin, ownerId: user.id };
}

// GET: Ambil daftar akun kasir beserta email dari auth.users
export async function GET(request: NextRequest) {
  try {
    const auth = await verifyOwner(request);
    if ("error" in auth) return auth.error;

    const { supabaseAdmin } = auth;

    const { data: cashierProfiles, error: listError } = await supabaseAdmin
      .from("profiles")
      .select("id, full_name, role, created_at")
      .eq("role", "cashier")
      .order("created_at", { ascending: true });

    if (listError) {
      return NextResponse.json(
        { error: "Gagal mengambil daftar profil kasir." },
        { status: 500 }
      );
    }

    const cashiers = await Promise.all(
      (cashierProfiles ?? []).map(async (profile) => {
        const { data: userData } =
          await supabaseAdmin.auth.admin.getUserById(profile.id);

        return {
          id: profile.id,
          full_name: profile.full_name,
          email: userData?.user?.email ?? "",
          created_at: profile.created_at,
        };
      })
    );

    return NextResponse.json({ cashiers });
  } catch (err) {
    console.error("GET /api/owner/cashier-account error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}

// PATCH: Ubah nama, email, dan/atau password akun kasir
export async function PATCH(request: NextRequest) {
  try {
    const auth = await verifyOwner(request);
    if ("error" in auth) return auth.error;

    const { supabaseAdmin } = auth;
    const body = await request.json();

    const cashierId =
      typeof body.cashierId === "string" ? body.cashierId.trim() : "";
    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!cashierId) {
      return NextResponse.json(
        { error: "ID akun kasir wajib disertakan." },
        { status: 400 }
      );
    }

    if (!fullName && !email && !password) {
      return NextResponse.json(
        { error: "Tidak ada perubahan data yang dikirim." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Format email baru tidak valid." },
        { status: 400 }
      );
    }

    if (password && password.length < 6) {
      return NextResponse.json(
        { error: "Password baru kasir minimal 6 karakter." },
        { status: 400 }
      );
    }

    // Pastikan target benar-benar akun dengan role 'cashier'
    const { data: targetProfile, error: targetError } = await supabaseAdmin
      .from("profiles")
      .select("id, full_name, role")
      .eq("id", cashierId)
      .single();

    if (targetError || !targetProfile || targetProfile.role !== "cashier") {
      return NextResponse.json(
        { error: "Akun kasir tidak ditemukan." },
        { status: 404 }
      );
    }

    // Update email dan/atau password di Supabase Auth
    if (email || password) {
      const authUpdates: {
        email?: string;
        email_confirm?: boolean;
        password?: string;
      } = {};

      if (email) {
        authUpdates.email = email;
        authUpdates.email_confirm = true;
      }

      if (password) {
        authUpdates.password = password;
      }

      const { error: updateAuthError } =
        await supabaseAdmin.auth.admin.updateUserById(cashierId, authUpdates);

      if (updateAuthError) {
        const isDuplicateEmail = updateAuthError.message
          ?.toLowerCase()
          .includes("already");

        return NextResponse.json(
          {
            error: isDuplicateEmail
              ? "Email tersebut sudah digunakan oleh akun lain."
              : `Gagal memperbarui akun login kasir: ${updateAuthError.message}`,
          },
          { status: 400 }
        );
      }
    }

    // Update nama lengkap di public.profiles jika diubah
    let updatedFullName = targetProfile.full_name;
    if (fullName && fullName !== targetProfile.full_name) {
      const { error: updateProfileError } = await supabaseAdmin
        .from("profiles")
        .update({ full_name: fullName })
        .eq("id", cashierId);

      if (updateProfileError) {
        return NextResponse.json(
          { error: "Login kasir diperbarui, tetapi gagal menyimpan nama kasir." },
          { status: 500 }
        );
      }

      updatedFullName = fullName;
    }

    const { data: latestUser } =
      await supabaseAdmin.auth.admin.getUserById(cashierId);

    return NextResponse.json({
      message: "Akun kasir berhasil diperbarui.",
      cashier: {
        id: cashierId,
        full_name: updatedFullName,
        email: latestUser?.user?.email ?? email,
      },
    });
  } catch (err) {
    console.error("PATCH /api/owner/cashier-account error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memperbarui akun kasir." },
      { status: 500 }
    );
  }
}