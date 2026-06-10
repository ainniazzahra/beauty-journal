import React, { useState } from 'react'
import { Sparkles, Eye, EyeOff, User, Mail, Lock, LogIn, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'

function InputField({ icon: Icon, type, placeholder, value, onChange, ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400">
        <Icon size={16} />
      </div>
      <input
        type={isPassword ? (show ? 'text' : 'password') : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-10 py-3 rounded-xl border border-pink-200 dark:border-gray-700
                   bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100
                   placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300
                   transition-all duration-150"
        {...props}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-500 transition-colors"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      )}
    </div>
  )
}

export default function LoginPage() {
  const { login, register } = useAuth()
  const toast = useToast()
  const [tab, setTab] = useState('login') // 'login' | 'register'
  const [loading, setLoading] = useState(false)

  // Login form
  const [loginData, setLoginData] = useState({ email: '', password: '' })

  // Register form
  const [regData, setRegData] = useState({ name: '', email: '', password: '', confirm: '' })

  async function handleLogin(e) {
    e.preventDefault()
    if (!loginData.email || !loginData.password) {
      toast('Isi semua field dulu!', 'error')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const result = login(loginData)
      if (!result.success) {
        toast(result.error, 'error')
      } else {
        toast('Selamat datang kembali! 💕', 'success')
      }
      setLoading(false)
    }, 600)
  }

  async function handleRegister(e) {
    e.preventDefault()
    const { name, email, password, confirm } = regData
    if (!name || !email || !password || !confirm) {
      toast('Semua field harus diisi ya!', 'error')
      return
    }
    if (password !== confirm) {
      toast('Password tidak cocok, cek lagi!', 'error')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const result = register({ name, email, password })
      if (!result.success) {
        toast(result.error, 'error')
      } else {
        toast('Akun berhasil dibuat! Selamat datang! 🌸', 'success')
      }
      setLoading(false)
    }, 700)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-pink-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-56 h-56 rounded-full bg-purple-200/30 blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative z-10">
        {/* Logo header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-500 shadow-lg mb-4">
            <Sparkles size={28} className="text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl text-gray-900 dark:text-white">Beauty</h1>
          <p className="text-pink-500 font-medium tracking-widest text-sm">JOURNAL</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">Skincare tracker kesayanganmu 💄</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-pink-100 dark:border-gray-800 overflow-hidden">
          {/* Tab switcher */}
          <div className="flex border-b border-pink-100 dark:border-gray-800">
            <button
              onClick={() => setTab('login')}
              className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-colors
                ${tab === 'login'
                  ? 'text-pink-600 border-b-2 border-pink-500 bg-pink-50/50 dark:bg-gray-800/50'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
            >
              <LogIn size={15} />
              Masuk
            </button>
            <button
              onClick={() => setTab('register')}
              className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-colors
                ${tab === 'register'
                  ? 'text-pink-600 border-b-2 border-pink-500 bg-pink-50/50 dark:bg-gray-800/50'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
            >
              <UserPlus size={15} />
              Daftar
            </button>
          </div>

          <div className="p-6">
            {tab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <p className="text-lg font-bold text-gray-800 dark:text-white mb-1">Halo lagi! 👋</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Masuk ke akun Beauty Journal kamu</p>
                </div>

                <InputField
                  icon={Mail}
                  type="email"
                  placeholder="Email"
                  value={loginData.email}
                  onChange={e => setLoginData(p => ({ ...p, email: e.target.value }))}
                  required
                />
                <InputField
                  icon={Lock}
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={e => setLoginData(p => ({ ...p, password: e.target.value }))}
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                  ) : (
                    <LogIn size={16} />
                  )}
                  {loading ? 'Masuk...' : 'Masuk Sekarang'}
                </button>

                <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                  Belum punya akun?{' '}
                  <button type="button" onClick={() => setTab('register')} className="text-pink-500 font-semibold hover:underline">
                    Daftar dulu
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <p className="text-lg font-bold text-gray-800 dark:text-white mb-1">Yuk gabung! 🌸</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Buat akun Beauty Journal gratis</p>
                </div>

                <InputField
                  icon={User}
                  type="text"
                  placeholder="Nama lengkap"
                  value={regData.name}
                  onChange={e => setRegData(p => ({ ...p, name: e.target.value }))}
                  required
                />
                <InputField
                  icon={Mail}
                  type="email"
                  placeholder="Email"
                  value={regData.email}
                  onChange={e => setRegData(p => ({ ...p, email: e.target.value }))}
                  required
                />
                <InputField
                  icon={Lock}
                  type="password"
                  placeholder="Password (min. 6 karakter)"
                  value={regData.password}
                  onChange={e => setRegData(p => ({ ...p, password: e.target.value }))}
                  required
                />
                <InputField
                  icon={Lock}
                  type="password"
                  placeholder="Konfirmasi password"
                  value={regData.confirm}
                  onChange={e => setRegData(p => ({ ...p, confirm: e.target.value }))}
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                  ) : (
                    <UserPlus size={16} />
                  )}
                  {loading ? 'Membuat akun...' : 'Buat Akun'}
                </button>

                <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                  Sudah punya akun?{' '}
                  <button type="button" onClick={() => setTab('login')} className="text-pink-500 font-semibold hover:underline">
                    Masuk di sini
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">Data tersimpan lokal di perangkat kamu 🔒</p>
      </div>
    </div>
  )
}
