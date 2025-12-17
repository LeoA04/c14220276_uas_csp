import { login } from '../auth/actions'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function LoginPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const error = searchParams.error;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-2 border-gray-200">
        <h1 className="text-3xl font-bold mb-6 text-center text-black">Login Portal</h1>
        
        {error && (
          <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-sm font-bold shadow-md">
            ⚠️ {error}
          </div>
        )}

        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-black text-black uppercase tracking-wider">Email</label>
            <input 
              name="email" 
              type="email" 
              required 
              className="border-2 border-gray-400 p-3 rounded-lg text-black focus:border-blue-600 outline-none bg-white placeholder-gray-500" 
              placeholder="Masukkan email anda..." 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-black text-black uppercase tracking-wider">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              className="border-2 border-gray-400 p-3 rounded-lg text-black focus:border-blue-600 outline-none bg-white placeholder-gray-500" 
              placeholder="Masukkan password anda..." 
            />
          </div>
          <button 
            formAction={login} 
            className="bg-blue-700 hover:bg-blue-800 text-white font-black py-3 rounded-lg transition-all shadow-lg text-lg uppercase"
          >
            Masuk Sekarang
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm font-bold text-gray-700">
          Belum punya akun? <a href="/register" className="text-blue-700 underline underline-offset-4 hover:text-blue-900">Daftar di sini</a>
        </p>
      </div>
    </div>
  )
}