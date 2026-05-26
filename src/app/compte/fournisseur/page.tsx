'use client'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function FournisseurPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) { router.push('/connexion'); return }
    if (user) {
      if (user.type !== 'fournisseur') { router.push('/compte'); return }
      const token = localStorage.getItem('token')
      fetch('/api/user', { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.json())
        .then(d => { setData(d.user); setLoading(false) })
        .catch(() => setLoading(false))
    }
  }, [user, authLoading, router])

  if (authLoading || loading) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center"><div className="text-6xl mb-4 animate-spin">⏳</div><p className="text-text-muted">Chargement...</p></div>
  }

  if (!data) return null

  const supplies = data.supplies || []
  const totalApprovisionne = supplies.reduce((s: number, sp: any) => s + sp.montant, 0)
  const montantDu = supplies.filter((s: any) => s.statut !== 'paye').reduce((sum: number, s: any) => sum + s.montant, 0)

  const statutLabels: Record<string, string> = { en_attente: 'En attente', recu: 'Reçu', paye: 'Payé' }
  const statutColors: Record<string, string> = { en_attente: 'bg-yellow-100 text-yellow-800', recu: 'bg-blue-100 text-blue-800', paye: 'bg-green-100 text-green-800' }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary">Espace Fournisseur</h1>
        <p className="text-text-muted">Bienvenue, {data.prenom} — {data.entreprise}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 bg-gradient-to-br from-green-600 to-green-700 text-white">
          <p className="text-white/80 text-sm font-medium">Total approvisionné</p>
          <p className="text-3xl font-bold mt-1">{totalApprovisionne.toFixed(2)} €</p>
        </div>
        <div className="card p-6">
          <p className="text-text-muted text-sm font-medium">Approvisionnements</p>
          <p className="text-3xl font-bold text-secondary mt-1">{supplies.length}</p>
        </div>
        <div className="card p-6">
          <p className="text-text-muted text-sm font-medium">Montant dû</p>
          <p className="text-3xl font-bold text-secondary mt-1">{montantDu.toFixed(2)} €</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <Link href="/compte/fournisseur/approvisionnements" className="card p-6 hover:border-green-500 border-2 border-transparent transition-all group">
          <div className="text-4xl mb-3">📦</div>
          <h3 className="font-bold text-secondary text-lg group-hover:text-green-600 transition-colors">Approvisionnements</h3>
          <p className="text-text-muted text-sm">Historique de vos livraisons à MBK</p>
        </Link>
        <Link href="/compte/fournisseur/reglements" className="card p-6 hover:border-green-500 border-2 border-transparent transition-all group">
          <div className="text-4xl mb-3">💰</div>
          <h3 className="font-bold text-secondary text-lg group-hover:text-green-600 transition-colors">Règlements & Crédits</h3>
          <p className="text-text-muted text-sm">Suivi de vos paiements et factures</p>
        </Link>
        <Link href="/compte/fournisseur/coordination" className="card p-6 hover:border-green-500 border-2 border-transparent transition-all group">
          <div className="text-4xl mb-3">🤝</div>
          <h3 className="font-bold text-secondary text-lg group-hover:text-green-600 transition-colors">Coordination</h3>
          <p className="text-text-muted text-sm">Coordination avec l&apos;entreprise MBK</p>
        </Link>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold text-secondary mb-4">Derniers approvisionnements</h2>
        {supplies.length === 0 ? (
          <p className="text-text-muted text-center py-8">Aucun approvisionnement pour le moment</p>
        ) : (
          <div className="space-y-3">
            {supplies.slice(0, 5).map((sp: any) => (
              <div key={sp.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-lg">🚛</div>
                  <div>
                    <p className="font-medium text-secondary">{sp.materiau}</p>
                    <p className="text-xs text-text-muted">{sp.reference} — {new Date(sp.date).toLocaleDateString('fr-FR')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{sp.montant.toFixed(2)} €</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statutColors[sp.statut] || 'bg-gray-100'}`}>{statutLabels[sp.statut] || sp.statut}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
