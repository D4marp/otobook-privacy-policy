import Link from 'next/link';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi - Otobook",
  description: "Kebijakan privasi lengkap Otobook. Pelajari bagaimana kami melindungi data pribadi Anda, menggunakan informasi, dan menjaga keamanan dalam aplikasi katalogisasi perpustakaan iOS.",
  keywords: ["kebijakan privasi", "otobook", "perlindungan data", "privasi", "keamanan data", "perpustakaan", "iOS"],
  openGraph: {
    title: "Kebijakan Privasi - Otobook",
    description: "Kebijakan privasi lengkap Otobook. Transparansi penuh tentang perlindungan data pribadi Anda.",
    type: "website",
    locale: "id_ID",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">O</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Otobook
              </h1>
            </Link>
            <nav>
              <Link 
                href="/" 
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Beranda
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Kebijakan Privasi
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Otobook menghormati dan melindungi privasi pengguna dengan komitmen penuh terhadap keamanan data Anda
            </p>
          </div>

          {/* Content Card */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-8 md:p-12">
              {/* Introduction */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Komitmen Privasi Kami</h2>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                  Otobook berkomitmen untuk melindungi privasi dan keamanan data pengguna. Kebijakan privasi ini menjelaskan 
                  bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda saat menggunakan aplikasi iOS kami.
                </p>
              </div>

              {/* Data Collection Section */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Data yang Kami Kumpulkan</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      Informasi Akun Pustakawan
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Kami mengumpulkan <strong>nama</strong>, <strong>email</strong>, <strong>nomor telepon</strong>, 
                      dan <strong>User ID</strong> untuk keperluan pembuatan dan pengelolaan akun pustakawan.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                      Media Katalogisasi
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      <strong>Foto atau video</strong> yang Anda unggah digunakan khusus untuk keperluan 
                      katalogisasi buku dalam sistem perpustakaan.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                      Data Lokasi (Opsional)
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      <strong>Informasi lokasi</strong> hanya dikumpulkan jika Anda mengaktifkan fitur ini 
                      untuk membantu pencarian perpustakaan terdekat.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Usage Section */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Penggunaan Data</h2>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                    Semua data yang dikumpulkan <strong>hanya digunakan untuk keperluan aplikasi Otobook</strong> 
                    dan <strong className="text-blue-600 dark:text-blue-400">tidak akan dibagikan kepada pihak ketiga</strong> 
                    tanpa persetujuan eksplisit dari Anda.
                  </p>
                </div>
              </div>

              {/* User Rights Section */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Hak Pengguna</h2>
                </div>
                
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6 border border-green-200 dark:border-green-800">
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
                    Anda memiliki hak penuh atas data pribadi Anda. Jika Anda ingin meminta penghapusan data atau 
                    memiliki pertanyaan terkait privasi, silakan hubungi kami melalui:
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-800 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <a 
                      href="mailto:info@otobook.id" 
                      className="text-green-600 dark:text-green-400 font-semibold hover:text-green-700 dark:hover:text-green-300 transition-colors"
                    >
                      info@otobook.id
                    </a>
                  </div>
                </div>
              </div>

              {/* Data Security Section */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Keamanan Data</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                      Enkripsi Data
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Semua data yang disimpan dalam aplikasi menggunakan enkripsi standar industri untuk melindungi informasi pribadi Anda.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                      Penyimpanan Lokal
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Data katalog buku utama disimpan secara lokal di perangkat iOS Anda, memberikan kontrol penuh atas informasi pribadi.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                      Backup Aman
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Fitur backup menggunakan iCloud dengan enkripsi end-to-end, memastikan hanya Anda yang dapat mengakses data backup.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Retention Section */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Penyimpanan & Penghapusan Data</h2>
                </div>
                
                <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-2xl p-6 border border-red-200 dark:border-red-800">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Durasi Penyimpanan</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        Data akun pustakawan disimpan selama akun aktif. Data katalog buku disimpan hingga Anda menghapusnya secara manual.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Penghapusan Otomatis</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        Akun yang tidak aktif selama 2 tahun akan dihapus secara otomatis beserta semua data terkait setelah pemberitahuan email.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Third Party Services */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Layanan Pihak Ketiga</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Apple Services</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      Aplikasi menggunakan layanan Apple seperti iCloud untuk backup dan Apple Maps untuk fitur lokasi perpustakaan.
                    </p>
                    <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                      <li>• iCloud: Backup terenkripsi data katalog</li>
                      <li>• Apple Maps: Pencarian lokasi perpustakaan terdekat</li>
                      <li>• Core Location: Deteksi lokasi pengguna (dengan izin)</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Analytics & Crash Reporting</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      Kami menggunakan Apple Analytics (opsional) untuk memahami penggunaan aplikasi dan memperbaiki bug.
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Data analytics bersifat anonim dan tidak mengandung informasi pribadi yang dapat mengidentifikasi pengguna.
                    </p>
                  </div>
                </div>
              </div>

              {/* User Rights Detailed */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Hak-Hak Anda</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Akses & Portabilitas</h3>
                    <ul className="text-gray-700 dark:text-gray-300 space-y-2">
                      <li>• Melihat semua data yang kami simpan</li>
                      <li>• Mengunduh salinan data Anda</li>
                      <li>• Memindahkan data ke layanan lain</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Kontrol & Koreksi</h3>
                    <ul className="text-gray-700 dark:text-gray-300 space-y-2">
                      <li>• Mengedit informasi profil</li>
                      <li>• Memperbaiki data yang tidak akurat</li>
                      <li>• Mengatur preferensi privasi</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Pembatasan & Objeksi</h3>
                    <ul className="text-gray-700 dark:text-gray-300 space-y-2">
                      <li>• Membatasi pemrosesan data</li>
                      <li>• Menolak penggunaan tertentu</li>
                      <li>• Menonaktifkan fitur opsional</li>
                    </ul>
                  </div>
                  
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-6 border border-red-200 dark:border-red-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Penghapusan</h3>
                    <ul className="text-gray-700 dark:text-gray-300 space-y-2">
                      <li>• Menghapus akun secara permanen</li>
                      <li>• Menghapus data spesifik</li>
                      <li>• Membatalkan persetujuan</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Policy Changes */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-violet-600 dark:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Perubahan Kebijakan</h2>
                </div>
                
                <div className="bg-violet-50 dark:bg-violet-900/20 rounded-2xl p-6 border border-violet-200 dark:border-violet-800">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Pemberitahuan Perubahan</h3>
                      <p className="text-gray-700 dark:text-gray-300 mb-3">
                        Jika ada perubahan material pada kebijakan privasi ini, kami akan memberitahu Anda melalui:
                      </p>
                      <ul className="text-gray-600 dark:text-gray-400 space-y-1 ml-4">
                        <li>• Notifikasi push dalam aplikasi</li>
                        <li>• Email ke alamat yang terdaftar</li>
                        <li>• Pemberitahuan saat membuka aplikasi</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Periode Peninjauan</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        Anda memiliki waktu 30 hari untuk meninjau perubahan kebijakan. Jika tidak setuju dengan perubahan, 
                        Anda dapat menghapus akun sebelum kebijakan baru berlaku.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legal Information */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Informasi Hukum</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-6 border border-amber-200 dark:border-amber-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Yurisdiksi & Hukum yang Berlaku</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-3">
                      Kebijakan privasi ini diatur oleh hukum Republik Indonesia. Kami mematuhi:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>• <strong>UU No. 27 Tahun 2022</strong> tentang Pelindungan Data Pribadi</li>
                      <li>• <strong>UU No. 19 Tahun 2016</strong> tentang Informasi dan Transaksi Elektronik</li>
                      <li>• <strong>Peraturan Menkominfo</strong> terkait perlindungan data</li>
                      <li>• <strong>Apple App Store Guidelines</strong> untuk aplikasi iOS</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Entitas Hukum</h3>
                    <div className="text-gray-700 dark:text-gray-300 space-y-2">
                      <p><strong>Nama Perusahaan:</strong> PT Otobook Indonesia</p>
                      <p><strong>Alamat:</strong> Jakarta, Indonesia</p>
                      <p><strong>NPWP:</strong> [Nomor akan diisi setelah pendirian resmi]</p>
                      <p><strong>Email Hukum:</strong> legal@otobook.id</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Children's Privacy */}
              <div className="mb-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Privasi Anak</h2>
                </div>
                
                <div className="bg-pink-50 dark:bg-pink-900/20 rounded-2xl p-6 border border-pink-200 dark:border-pink-800">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Perlindungan Data Anak</h3>
                  <div className="text-gray-700 dark:text-gray-300 space-y-3">
                    <p>
                      Aplikasi Otobook tidak ditujukan untuk anak di bawah 13 tahun. Kami tidak dengan sengaja 
                      mengumpulkan informasi pribadi dari anak-anak.
                    </p>
                    <p>
                      Jika Anda adalah orangtua dan mengetahui bahwa anak Anda memberikan informasi pribadi kepada kami, 
                      silakan hubungi kami segera di <strong>info@otobook.id</strong>.
                    </p>
                    <p>
                      Jika kami mengetahui bahwa kami telah mengumpulkan informasi pribadi dari anak di bawah 13 tahun 
                      tanpa izin orangtua, kami akan segera menghapus informasi tersebut.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Hubungi Kami</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    Untuk pertanyaan tentang privasi, permintaan akses data, atau penghapusan akun, silakan hubungi tim privasi kami:
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Email Privasi</h4>
                    <a 
                      href="mailto:info@otobook.id" 
                      className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      info@otobook.id
                    </a>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Respons dalam 2-3 hari kerja
                    </p>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Data Protection Officer</h4>
                    <a 
                      href="mailto:dpo@otobook.id" 
                      className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      dpo@otobook.id
                    </a>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Untuk masalah privasi khusus
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
                    <strong>Tip:</strong> Sertakan ID pengguna dan deskripsi detail permintaan Anda untuk proses yang lebih cepat.
                  </p>
                </div>
              </div>

              {/* Privacy Summary */}
              <div className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Ringkasan Komitmen Privasi</h2>
                  <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Komitmen utama kami dalam melindungi privasi dan data pribadi Anda
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Data Minimal</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Hanya mengumpulkan data yang diperlukan untuk fungsi aplikasi
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Tidak Dibagikan</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Data pribadi tidak akan dibagikan ke pihak ketiga tanpa izin
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Kontrol Penuh</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Anda memiliki kontrol penuh atas data pribadi Anda
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm">
              <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                Terakhir diperbarui: 22 September 2025
              </span>
            </div>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">
              Versi 1.0 - Kebijakan Privasi Lengkap
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">O</span>
              </div>
              <span className="text-gray-900 dark:text-white font-semibold">Otobook</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Beranda
              </Link>
              <Link href="/privacy" className="text-blue-600 dark:text-blue-400 font-semibold">
                Kebijakan Privasi
              </Link>
              <a 
                href="mailto:info@otobook.id" 
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Kontak
              </a>
              <a 
                href="mailto:legal@otobook.id" 
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Legal
              </a>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-6 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              © 2025 Otobook. Semua hak dilindungi. Aplikasi katalogisasi perpustakaan yang menghormati privasi Anda.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
