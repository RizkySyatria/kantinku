// app/page.tsx
import CtaButton from "./components/CtaButton";
import PwaRedirect from "./components/PwaRedirect";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PwaRedirect/>
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white shadow-sm">
              K
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Kantin<span className="text-emerald-600">Ku</span>
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#masalah" className="hover:text-emerald-600">
              Solusi
            </a>
            <a href="#fitur" className="hover:text-emerald-600">
              Fitur Utama
            </a>
            <a href="#cara-kerja" className="hover:text-emerald-600">
              Cara Kerja
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <CtaButton
              href="/login"
              label="Masuk"
              location="navbar_login"
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            />
            <CtaButton
              href="/login"
              label="Mulai Sekarang"
              location="navbar_cta"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-white to-slate-50 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/70 px-3.5 py-1 text-xs font-semibold text-emerald-800">
            Smart Management for Culinary Businesses
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
            Kelola Usaha Kantin &amp; Kuliner{" "}
            <span className="text-emerald-600">Lebih Praktis</span> dalam Satu Aplikasi
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Tinggalkan pencatatan manual di buku. KantinKu membantu pemilik kantin
            dan pelaku UMKM kuliner mencatat transaksi kasir (POS), mengelola produk,
            dan memantau operasional harian secara terorganisir.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaButton
              href="/login"
              label="Mulai Gunakan KantinKu"
              location="hero_primary"
              className="w-full rounded-xl bg-emerald-600 px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 sm:w-auto"
            />
            <CtaButton
              href="/login"
              label="Coba Demo Aplikasi"
              location="hero_demo"
              className="w-full rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-100 sm:w-auto"
            />
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Dapat diakses langsung melalui browser HP maupun laptop (PWA Ready)
          </p>
        </div>
      </section>

      {/* Masalah yang Diselesaikan */}
      <section id="masalah" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Masih Mengalami Kendala Ini Saat Berjualan?
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              KantinKu dirancang khusus untuk menjawab tantangan harian pengelola
              kantin sekolah, kampus, perkantoran, dan UMKM kuliner.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-bold text-slate-900">
                Catatan Manual Rawan Salah
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Saat jam istirahat ramai, pencatatan di kertas sering terlewat atau
                salah hitung total belanja pelanggan.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-bold text-slate-900">
                Data Produk &amp; Stok Tidak Terkontrol
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Sulit mengetahui sisa menu yang tersedia secara cepat tanpa mengecek
                satu per satu ke dapur atau etalase.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-bold text-slate-900">
                Rekap Penjualan Memakan Waktu
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Menghitung total pemasukan harian secara manual setiap tutup toko
                menyita waktu dan tenaga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Utama */}
      <section id="fitur" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Fitur Utama KantinKu
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
            Dirancang sederhana agar mudah dipahami oleh pemilik usaha maupun kasir.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
              POS Kasir
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Transaksi Kasir Cepat
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Pilih menu, hitung otomatis total belanja, dan catat riwayat transaksi
              harian dengan antarmuka ramah layar sentuh.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
              Produk &amp; Stok
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Manajemen Produk
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Atur daftar menu makanan dan minuman, harga jual, serta ketersediaan
              produk dengan mudah dari satu dashboard.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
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

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-bold text-purple-800">
              Mobile PWA
            </span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              Ringan &amp; Responsif
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Dapat dipasang langsung di layar utama smartphone tanpa perlu mengunduh
              aplikasi berat.
            </p>
          </div>
        </div>
      </section>

      {/* Cara Kerja */}
      <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl bg-emerald-700 px-6 py-12 text-white sm:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Mulai Kelola Usaha Kuliner Anda Sekarang
            </h2>
            <p className="mt-3 text-sm text-emerald-100 sm:text-base">
              Masuk ke dashboard KantinKu untuk mencoba alur pengelolaan produk dan
              pencatatan transaksi kasir secara langsung.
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
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>&copy; {new Date().getFullYear()} KantinKu. Solusi Digital Usaha Kuliner.</p>
          <a
            href="https://www.instagram.com/kantinku.official"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-600 hover:underline"
          >
            Instagram: @kantinku.official
          </a>
        </div>
      </footer>
    </div>
  );
}