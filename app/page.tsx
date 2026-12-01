// app/page.tsx
import CtaButton from "./components/CtaButton";
import PwaRedirect from "./components/PwaRedirect";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PwaRedirect />

      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/icons/logo.png"
              alt="Logo KantinKu"
              className="h-9 w-9 rounded-xl object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              Kantin<span className="text-emerald-600">Ku</span>
            </span>
          </a>

          {/* Navigasi Desktop */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#masalah" className="transition hover:text-emerald-600">
              Solusi
            </a>
            <a href="#fitur" className="transition hover:text-emerald-600">
              Fitur Utama
            </a>
            <a href="#cara-kerja" className="transition hover:text-emerald-600">
              Cara Kerja
            </a>
          </nav>

          {/* Action Buttons (Responsif Mobile & Desktop) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <CtaButton
              href="/login"
              label="Masuk"
              location="navbar_login"
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:px-3.5 sm:py-2 sm:text-sm"
            />
            <CtaButton
              href="/login"
              label="Mulai Sekarang"
              location="navbar_cta"
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 sm:px-4 sm:py-2 sm:text-sm"
            />
          </div>
        </div>
      </header>

      {/* Hero Section — 2 Kolom di Desktop, Proporsional di Mobile */}
      <section className="relative overflow-hidden border-b border-slate-200/60 bg-gradient-to-br from-emerald-50/90 via-white to-slate-50 px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Copywriting & CTA */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-100/80 px-3.5 py-1 text-xs font-semibold text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Smart Management for Culinary Businesses
            </span>

            <h1 className="mt-4 text-[26px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Kelola Usaha Kantin &amp; Kuliner{" "}
              <span className="text-emerald-600">Lebih Praktis</span> dalam Satu
              Aplikasi
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0 lg:text-lg">
              Tinggalkan pencatatan manual di buku. KantinKu membantu pemilik
              kantin dan pelaku UMKM kuliner mencatat transaksi kasir (POS),
              mengelola kategori produk, dan memantau operasional harian secara
              terorganisir.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <CtaButton
                href="/login"
                label="Mulai Gunakan KantinKu"
                location="hero_primary"
                className="w-full rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 sm:w-auto sm:text-base"
              />
              <CtaButton
                href="/demo"
                label="Coba Demo Aplikasi"
                location="hero_demo"
                className="w-full rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:w-auto sm:text-base"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 lg:justify-start">
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Siap di HP &amp; Laptop (PWA)
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Multi-Role Owner &amp; Kasir
              </span>
            </div>
          </div>

          {/* Kolom Kanan: Visual Pratinjau Aplikasi KantinKu */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-6 lg:max-w-none">
              {/* Top Bar Mockup */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/icons/logo.png"
                    alt="KantinKu Preview"
                    className="h-7 w-7 rounded-lg object-contain"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      KantinKu POS • Kasir Aktif
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Kantin Kampus &amp; UMKM Kuliner
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Online
                </span>
              </div>

              {/* Ringkasan Metrik Singkat */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-emerald-600 p-3.5 text-white">
                  <p className="text-[11px] text-emerald-100">Transaksi Hari Ini</p>
                  <p className="mt-1 text-lg font-extrabold sm:text-xl">
                    Rp 1.450.000
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-100">
                    42 pesanan tercatat otomatis
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-[11px] text-slate-500">Status Menu &amp; Stok</p>
                  <p className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                    18 Menu Aktif
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-600">
                    Filter kategori siap pakai
                  </p>
                </div>
              </div>

              {/* Simulasi Filter Kategori & Daftar Menu */}
              <div className="mt-4">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">
                    Semua
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                    Makanan
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                    Minuman
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                    Snack
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Nasi Ayam Geprek
                      </p>
                      <p className="text-[11px] text-slate-500">Kategori: Makanan</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700">
                      Rp 12.000
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Es Teh Manis Jumbo
                      </p>
                      <p className="text-[11px] text-slate-500">Kategori: Minuman</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700">
                      Rp 5.000
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Masalah yang Diselesaikan */}
      <section id="masalah" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Permasalahan Operasional
            </span>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
              Masih Mengalami Kendala Ini Saat Berjualan?
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              KantinKu dirancang khusus untuk menjawab tantangan harian pengelola
              kantin sekolah, kampus, perkantoran, dan UMKM kuliner.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
                </svg>
              </div>
              <p className="mt-4 text-base font-bold text-slate-900">
                Catatan Manual Rawan Salah
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Saat jam istirahat ramai, pencatatan di kertas sering terlewat
                atau salah hitung total belanja pelanggan.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
                </svg>
              </div>
              <p className="mt-4 text-base font-bold text-slate-900">
                Data Produk &amp; Stok Tidak Terkontrol
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Sulit mengetahui sisa menu yang tersedia secara cepat tanpa
                mengecek satu per satu ke dapur atau etalase.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="mt-4 text-base font-bold text-slate-900">
                Rekap Penjualan Memakan Waktu
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Menghitung total pemasukan harian secara manual setiap tutup
                toko menyita waktu dan tenaga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Utama */}
      <section id="fitur" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Solusi Lengkap
          </span>
          <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Fitur Utama KantinKu
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
            Dirancang sederhana agar mudah dipahami oleh pemilik usaha maupun
            kasir.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-300">
            <span className="inline-block rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
              POS Kasir
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Transaksi Kasir Cepat
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Dilengkapi filter kategori produk, hitung otomatis total belanja,
              dan filter riwayat transaksi berdasarkan tanggal.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300">
            <span className="inline-block rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
              Produk &amp; Stok
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Manajemen Produk
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Atur daftar menu makanan dan minuman, harga jual, kategori, serta
              ketersediaan produk dari satu dashboard.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-sky-300">
            <span className="inline-block rounded-lg bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-800">
              Akses Peran
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Multi-Role Owner &amp; Kasir
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Pemisahan hak akses login antara pemilik usaha (Owner) dan petugas
              kasir (Cashier) sesuai kebutuhan operasional.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-purple-300">
            <span className="inline-block rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-bold text-purple-800">
              Mobile PWA
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Ringan &amp; Responsif
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Dapat dipasang langsung di layar utama smartphone tanpa perlu
              mengunduh aplikasi berat dari toko aplikasi.
            </p>
          </div>
        </div>
      </section>

      {/* Cara Kerja (3 Langkah Sederhana) */}
      <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Alur Penggunaan
          </span>
          <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
            Mulai dalam 3 Langkah Mudah
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
              1
            </span>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Masuk Sesuai Peran
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Login menggunakan akun Owner untuk mengelola menu dan laporan,
              atau akun Kasir untuk melayani transaksi harian.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
              2
            </span>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Atur Menu &amp; Kategori
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Tambahkan daftar makanan, minuman, dan harga jual agar siap
              dipilih cepat di layar kasir POS.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
              3
            </span>
            <h3 className="mt-4 text-base font-bold text-slate-900">
              Catat &amp; Pantau Transaksi
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Proses pesanan pelanggan dalam hitungan detik dan pantau riwayat
              penjualan kapan saja dari HP atau laptop.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner Penutup */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-emerald-700 px-6 py-12 text-white shadow-lg shadow-emerald-900/10 sm:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Siap Digitalisasi Operasional Kantin Anda?
            </h2>
            <p className="mt-3 text-sm text-emerald-100 sm:text-base">
              Masuk ke dashboard KantinKu sekarang untuk mencoba alur pengelolaan
              produk dan pencatatan transaksi kasir secara langsung.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaButton
                href="/login"
                label="Masuk ke Dashboard KantinKu"
                location="bottom_banner_cta"
                className="rounded-xl bg-white px-7 py-3.5 text-base font-bold text-emerald-700 shadow-sm hover:bg-emerald-50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <img
              src="/icons/logo.png"
              alt="Logo KantinKu"
              className="h-5 w-5 rounded object-contain"
            />
            <p>
              &copy; {new Date().getFullYear()} KantinKu. Solusi Digital Usaha
              Kuliner.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/kantinku.official"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-600 hover:underline"
            >
              Instagram: @kantinku.official
            </a>
            <a
              href="https://www.tiktok.com/@kantinku.official"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-600 hover:underline"
            >
              TikTok: @kantinku.official
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}