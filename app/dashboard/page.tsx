import { createClient } from '@/utils/supabase/server'
import { logout } from '../auth/actions'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Cek Sesi User di Server Side
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  // Jika tidak ada user atau error, tendang balik ke login
  if (userError || !user) {
    redirect('/login')
  }

  // 2. Ambil Data Announcements dari Database
  const { data: announcements, error: dbError } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-100 text-black">
      {/* NAVIGATION BAR - Kontras Tinggi */}
      <nav className="bg-white border-b-4 border-blue-800 p-4 shadow-xl sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xl">EP</span>
            </div>
            <h1 className="font-black text-2xl text-blue-900 tracking-tighter uppercase">
              Employee Portal
            </h1>
          </div>
          
          <form action={logout}>
            <button className="bg-red-600 hover:bg-red-800 text-white px-8 py-2 rounded-lg text-sm font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all transform active:translate-y-1 active:shadow-none uppercase border-2 border-black">
              Logout
            </button>
          </form>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto p-6">
        
        {/* WELCOME SECTION */}
        <div className="bg-blue-900 rounded-2xl p-8 text-white mb-10 shadow-2xl border-4 border-black">
          <h2 className="text-sm uppercase tracking-[0.2em] font-bold opacity-80 mb-2">Status Profil</h2>
          <h3 className="text-3xl font-black mb-1">Selamat Datang, Karyawan</h3>
          <p className="text-xl font-medium text-blue-200 bg-blue-950/50 inline-block px-3 py-1 rounded border border-blue-700">
            {user.email}
          </p>
        </div>

        {/* ANNOUNCEMENTS SECTION */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-8 w-2 bg-blue-700 rounded-full"></div>
          <h3 className="text-2xl font-black uppercase text-gray-900">Pengumuman Internal</h3>
        </div>

        {dbError ? (
          <div className="bg-yellow-100 border-4 border-yellow-600 p-4 rounded-xl text-yellow-900 font-bold">
            Gagal mengambil data pengumuman: {dbError.message}
          </div>
        ) : (
          <div className="grid gap-6">
            {announcements && announcements.length > 0 ? (
              announcements.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white p-6 rounded-2xl border-4 border-gray-200 shadow-[8px_8px_0px_0px_rgba(229,231,235,1)] hover:border-blue-500 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                    <h4 className="font-black text-2xl text-gray-900 leading-tight">
                      {item.title}
                    </h4>
                    <span className="inline-block bg-gray-900 text-white text-xs font-black px-4 py-2 rounded-full uppercase tracking-widest shrink-0">
                      {new Date(item.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="h-1 w-20 bg-blue-600 mb-4 rounded-full"></div>
                  <p className="text-gray-700 text-lg leading-relaxed font-medium">
                    {item.content}
                  </p>
                </div>
              ))
            ) : (
              <div className="bg-white border-4 border-dashed border-gray-300 p-20 rounded-3xl text-center">
                <p className="text-gray-400 font-bold text-xl italic">
                  Belum ada pengumuman yang diterbitkan.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto p-10 text-center border-t-2 border-gray-200 mt-10">
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">
          © 2025 UAS Client-Side Programming • C14220276
        </p>
      </footer>
    </div>
  )
}