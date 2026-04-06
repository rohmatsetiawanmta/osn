import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, BookOpen, Clock, Award } from "lucide-react";

// Mock Data: Nanti data ini akan kita ambil dari api.php menggunakan Axios/React Query
const MOCK_PERTEMUAN = [
  {
    id: 1,
    judul: "Teori Bilangan: Sifat Keterbagian",
    deskripsi: "Membahas konsep dasar keterbagian, FPB, KPK, dan Teorema Sisa.",
    jumlah_materi: 3,
    status: "Selesai",
    tgl: "2026-03-30",
  },
  {
    id: 2,
    judul: "Aljabar: Polinom dan Faktorisasi",
    deskripsi:
      "Pendalaman materi polinomial, teorema Vieta, dan teknik faktorisasi tingkat lanjut.",
    jumlah_materi: 5,
    status: "Sedang Berlangsung",
    tgl: "2026-04-06",
  },
  {
    id: 3,
    judul: "Kombinatorika: Counting Principles",
    deskripsi:
      "Prinsip inklusi-eksklusi, permutasi, dan kombinasi dalam soal OSN.",
    jumlah_materi: 4,
    status: "Mendatang",
    tgl: "2026-04-13",
  },
];

export default function Home() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Bagian Atas */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-100">
        <h1 className="text-3xl font-bold mb-2">Halo, Pejuang OSN! 👋</h1>
        <p className="opacity-90 max-w-lg">
          Selamat datang di portal pelatihan OSN Matematika. Pilih pertemuan di
          bawah untuk memulai belajar.
        </p>
      </header>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BookOpen className="text-blue-600" />
            Daftar Pertemuan
          </h2>
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
            Total {MOCK_PERTEMUAN.length} Pertemuan
          </span>
        </div>

        <div className="grid gap-4">
          {MOCK_PERTEMUAN.map((pertemuan) => (
            <Link
              key={pertemuan.id}
              to={`/pertemuan/${pertemuan.id}`}
              className="group bg-white border border-gray-100 p-5 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                      pertemuan.status === "Selesai"
                        ? "bg-green-100 text-green-700"
                        : pertemuan.status === "Sedang Berlangsung"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {pertemuan.status}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={12} /> {pertemuan.tgl}
                  </span>
                </div>

                <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">
                  Pertemuan {pertemuan.id}: {pertemuan.judul}
                </h3>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                  {pertemuan.deskripsi}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden md:block">
                  <div className="text-sm font-semibold text-slate-700">
                    {pertemuan.jumlah_materi} Materi
                  </div>
                  <div className="text-xs text-gray-400">Tersedia</div>
                </div>
                <div className="bg-gray-50 p-2 rounded-full group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ChevronRight size={20} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Info Card / Sidebar Alternative (Bawah) */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl flex items-start gap-4">
          <div className="bg-orange-500 p-3 rounded-xl text-white">
            <Award size={24} />
          </div>
          <div>
            <h4 className="font-bold text-orange-900">Latihan Harian</h4>
            <p className="text-sm text-orange-800 opacity-80 mb-3">
              Asah kemampuanmu setiap hari dengan 1 soal menantang.
            </p>
            <Link
              to="/daily"
              className="text-sm font-bold text-orange-600 hover:underline"
            >
              Mulai Kerjakan &rarr;
            </Link>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start gap-4">
          <div className="bg-blue-600 p-3 rounded-xl text-white">
            <BookOpen size={24} />
          </div>
          <div>
            <h4 className="font-bold text-blue-900">Modul PDF</h4>
            <p className="text-sm text-blue-800 opacity-80 mb-3">
              Download semua modul pelatihan untuk dipelajari offline.
            </p>
            <button className="text-sm font-bold text-blue-600 hover:underline">
              Buka Folder Modul &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
