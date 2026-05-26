import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Zap, Loader2 } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import SEOHead from '../components/common/SEOHead'
import toast from 'react-hot-toast'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { register, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password.length < 6) { toast.error('Password must be at least 6 characters'); return }
    try {
      await register(name, email, password)
      toast.success('Account created!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.')
    }
  }

  return (
    <>
      <SEOHead title="Sign Up" />
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
                <Zap size={18} className="text-white" fill="white" />
              </div>
            </Link>
            <h1 className="font-display font-800 text-2xl text-ink-900">Create your account</h1>
            <p className="font-body text-sm text-ink-500 mt-1">Save deals and track prices across platforms</p>
          </div>

          <div className="card p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-body font-medium text-ink-700 mb-1.5">Full name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Rahul Sharma" className="input-base" required />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-ink-700 mb-1.5">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-base" required />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-ink-700 mb-1.5">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 6 characters" className="input-base" required />
              </div>
              <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-3 text-base">
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : 'Create account'}
              </button>
            </form>
            <p className="text-center text-sm font-body text-ink-500 mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-600 font-medium hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
