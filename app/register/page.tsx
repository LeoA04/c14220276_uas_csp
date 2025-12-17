import { signup } from '../auth/actions'

export default async function RegisterPage(props: { searchParams: Promise<{ error?: string }> }) {
  const searchParams = await props.searchParams;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-2 border-gray-200">
        <h1 className="text-3xl font-bold mb-6 text-center text-black">Registrasi Baru</h1>
        
        {searchParams.error && (
          <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-sm font-bold shadow-md">
            ⚠️ {searchParams.error}
          </div>
        )}

        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-black text-black uppercase">Email Perusahaan</label>
            <input 
              name="email" 
              type="email" 
              required 
              className="border-2 border-gray-400 p-3 rounded-lg text-black focus:border-green-600 outline-none bg-white placeholder-gray-500" 
              placeholder="email@perusahaan.com" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-black text-black uppercase">Password Baru</label>
            <input 
              name="password" 
              type="password" 
              required 
              className="border-2 border-gray-400 p-3 rounded-lg text-black focus:border-green-600 outline-none bg-white placeholder-gray-500" 
              placeholder="Min. 6 karakter" 
            />
          </div>

          <button 
            formAction={signup} 
            className="bg-green-700 hover:bg-green-800 text-white font-black py-3 rounded-lg transition-all shadow-lg text-lg uppercase"
          >
            Daftar Sekarang
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm font-bold text-gray-700">
          Sudah punya akun? <a href="/login" className="text-blue-700 underline underline-offset-4 hover:text-blue-900">Login Kembali</a>
        </p>
      </div>
    </div>
  )
}