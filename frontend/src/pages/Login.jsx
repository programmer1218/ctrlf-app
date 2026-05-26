import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Zap, Loader2 } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import SEOHead from '../components/common/SEOHead'
import toast from 'react-hot-toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const { login, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(email, password)
      toast.success('Welcome back!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.')
    }
  }

  return (
    <>
      <SEOHead title="Login" />
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
                <Zap size={18} className="text-white" fill="white" />
              </div>
            </Link>
            <h1 className="font-display font-800 text-2xl text-ink-900">Welcome back</h1>
            <p className="font-body text-sm text-ink-500 mt-1">Login to access your wishlist and saved deals</p>
          </div>

          <div className="card p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-body font-medium text-ink-700 mb-1.5">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-base" required />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-ink-700 mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-base pr-10" required />
                  <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-3 text-base">
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : 'Login'}
              </button>
            </form>

            <p className="text-center text-sm font-body text-ink-500 mt-5">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand-600 font-medium hover:underline">Sign up free</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
