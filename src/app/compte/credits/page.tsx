'use client'
import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CreditsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) { router.push('/connexion'); return }
    if (user) {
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

  if (!data || data.type !== 'B2B') {
    router.push('/compte')
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/compte" className="text-text-muted hover:text-primary transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
        </Link>
        <h1 className="text-3xl font-bold text-secondary">Mes Crédits</h1>
      </div>

      <div className="card p-8 bg-gradient-to-br from-primary to-primary-dark text-white mb-8">
        <p className="text-white/80 text-lg">Solde actuel</p>
        <p className="text-5xl font-bold mt-2">{data.creditBalance.toFixed(2)} €</p>
        <p className="text-white/60 text-sm mt-2">Crédit fournisseur disponible pour vos achats professionnels</p>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold text-secondary mb-4">Historique des transactions</h2>
        {data.transactions?.length === 0 ? (
          <p className="text-text-muted text-center py-8">Aucune transaction pour le moment</p>
        ) : (
          <div className="space-y-3">
            {data.transactions?.map((tx: any) => (
              <div key={tx.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${tx.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {tx.type === 'credit' ? '➕' : '➖'}
                  </div>
                  <div>
                    <p className="font-medium text-secondary">{tx.description}</p>
                    <p className="text-xs text-text-muted">{new Date(tx.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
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
