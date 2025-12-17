export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold mb-4">Employee Portal</h1>
        <p className="text-xl opacity-90 mb-8">
          Selamat datang di gerbang masuk informasi karyawan. Silakan masuk untuk melihat status profil dan pengumuman terbaru.
        </p>
        <div className="flex gap-4 justify-center">
          <a 
            href="/login" 
            className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl"
          >
            Login Karyawan
          </a>
          <a 
            href="/register" 
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-blue-700 transition"
          >
            Daftar
          </a>
        </div>
      </div>
      <footer className="absolute bottom-8 text-sm opacity-60">
        © 2025 Employee Portal - C14220276
      </footer>
    </div>
  )
}