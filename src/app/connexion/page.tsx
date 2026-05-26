'use client'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const result = await login(form.email, form.password)
    if (result.success) {
      router.push('/compte')
    } else {
      setError(result.error || 'Erreur de connexion')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary mb-2">Connexion</h1>
          <p className="text-text-muted">Accédez à votre espace client</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Email</label>
            <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="votre@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Mot de passe</label>
            <input required type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Votre mot de passe" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          <p className="text-center text-text-muted text-sm">
            Pas encore de compte ?{' '}
            <Link href="/inscription" className="text-primary font-medium hover:underline">Créer un compte</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
