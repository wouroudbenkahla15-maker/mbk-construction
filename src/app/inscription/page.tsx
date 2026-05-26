'use client'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const { register } = useAuth()
  const router = useRouter()
  const [type, setType] = useState('B2C')
  const [form, setForm] = useState({ email: '', password: '', confirmPassword: '', nom: '', prenom: '', telephone: '', adresse: '', ville: '', codePostal: '', entreprise: '', siret: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }
    if (form.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères')
      return
    }

    setLoading(true)
    const result = await register({ ...form, type })
    if (result.success) {
      router.push('/compte')
    } else {
      setError(result.error || 'Erreur d\'inscription')
    }
    setLoading(false)
  }

  const update = (field: string, value: string) => setForm({ ...form, [field]: value })

  return (
    <div className="min-h-[80vh] py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-secondary mb-2">Créer un Compte</h1>
          <p className="text-text-muted">Rejoignez MBK pour bénéficier de tous nos services</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="grid grid-cols-3 gap-4 mb-8">
            <button onClick={() => setType('B2C')}
              className={`p-4 rounded-xl border-2 text-center transition-all ${type === 'B2C' ? 'border-accent bg-accent/5' : 'border-gray-200 hover:border-gray-300'}`}>
              <span className="text-2xl">🏡</span>
              <p className="font-semibold mt-1">Particulier</p>
              <p className="text-sm text-text-muted">Pour vos projets</p>
            </button>
            <button onClick={() => setType('B2B')}
              className={`p-4 rounded-xl border-2 text-center transition-all ${type === 'B2B' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
              <span className="text-2xl">🏢</span>
              <p className="font-semibold mt-1">Professionnel</p>
              <p className="text-sm text-text-muted">Pour votre entreprise</p>
            </button>
            <button onClick={() => setType('fournisseur')}
              className={`p-4 rounded-xl border-2 text-center transition-all ${type === 'fournisseur' ? 'border-green-600 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
              <span className="text-2xl">🚛</span>
              <p className="font-semibold mt-1">Fournisseur</p>
              <p className="text-sm text-text-muted">Pour approvisionner MBK</p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">{error}</div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Prénom *</label>
                <input required value={form.prenom} onChange={e => update('prenom', e.target.value)} placeholder="Votre prénom" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Nom *</label>
                <input required value={form.nom} onChange={e => update('nom', e.target.value)} placeholder="Votre nom" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Email *</label>
                <input required type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="votre@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Téléphone</label>
                <input value={form.telephone} onChange={e => update('telephone', e.target.value)} placeholder="Votre numéro" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">Adresse</label>
              <input value={form.adresse} onChange={e => update('adresse', e.target.value)} placeholder="Votre adresse" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Ville</label>
                <input value={form.ville} onChange={e => update('ville', e.target.value)} placeholder="Ville" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Code Postal</label>
                <input value={form.codePostal} onChange={e => update('codePostal', e.target.value)} placeholder="Code postal" />
              </div>
            </div>

            {(type === 'B2B' || type === 'fournisseur') && (
              <div className={`p-4 rounded-xl border ${type === 'fournisseur' ? 'bg-green-50 border-green-200' : 'bg-primary/5 border-primary/20'}`}>
                <h3 className="font-semibold text-secondary mb-3">Informations professionnelles</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Entreprise *</label>
                    <input required value={form.entreprise} onChange={e => update('entreprise', e.target.value)} placeholder="Nom de l'entreprise" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Numéro SIRET *</label>
                    <input required value={form.siret} onChange={e => update('siret', e.target.value)} placeholder="14 chiffres" />
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Mot de passe *</label>
                <input required type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min. 6 caractères" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">Confirmer *</label>
                <input required type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} placeholder="Confirmer le mot de passe" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
              {loading ? 'Création...' : `Créer mon compte ${type === 'B2B' ? 'professionnel' : type === 'fournisseur' ? 'fournisseur' : 'particulier'}`}
            </button>

            <p className="text-center text-text-muted text-sm">
              Déjà un compte ?{' '}
              <Link href="/connexion" className="text-primary font-medium hover:underline">Se connecter</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
