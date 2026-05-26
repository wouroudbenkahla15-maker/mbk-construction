'use client'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function ReglementsPage() {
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
  const total = supplies.reduce((s: number, sp: any) => s + sp.montant, 0)
  const paye = supplies.filter((s: any) => s.statut === 'paye').reduce((s: number, sp: any) => s + sp.montant, 0)
  const restant = total - paye
  const transactions = data.transactions || []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/compte/fournisseur" className="text-text-muted hover:text-green-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
        </Link>
        <h1 className="text-3xl font-bold text-secondary">Règlements & Crédits</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 bg-gradient-to-br from-green-600 to-green-700 text-white">
          <p className="text-white/80 text-sm">Total facturé</p>
          <p className="text-3xl font-bold mt-1">{total.toFixed(2)} €</p>
        </div>
        <div className="card p-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
          <p className="text-white/80 text-sm">Total payé</p>
          <p className="text-3xl font-bold mt-1">{paye.toFixed(2)} €</p>
        </div>
        <div className="card p-6 bg-gradient-to-br from-amber-600 to-amber-700 text-white">
          <p className="text-white/80 text-sm">Solde restant</p>
          <p className="text-3xl font-bold mt-1">{restant.toFixed(2)} €</p>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold text-secondary mb-4">Historique des transactions</h2>
        {transactions.length === 0 ? (
          <p className="text-text-muted text-center py-8">Aucune transaction enregistrée</p>
        ) : (
          <div className="space-y-3">
            {transactions.map((tx: any) => (
              <div key={tx.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-secondary">{tx.description}</p>
                  <p className="text-xs text-text-muted">{new Date(tx.date).toLocaleDateString('fr-FR')}</p>
                </div>
                <span className={`font-bold text-lg ${tx.montant > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.montant > 0 ? '+' : ''}{tx.montant.toFixed(2)} €
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
