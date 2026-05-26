'use client'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function ApprovisionnementsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [supplies, setSupplies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) { router.push('/connexion'); return }
    if (user?.type !== 'fournisseur') { router.push('/compte'); return }
    const token = localStorage.getItem('token')
    fetch('/api/supplies', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => { setSupplies(d.supplies || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [user, authLoading, router])

  if (authLoading || loading) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center"><div className="text-6xl mb-4 animate-spin">⏳</div><p className="text-text-muted">Chargement...</p></div>
  }

  const statutLabels: Record<string, string> = { en_attente: 'En attente', recu: 'Reçu', paye: 'Payé' }
  const statutColors: Record<string, string> = { en_attente: 'bg-yellow-100 text-yellow-800', recu: 'bg-blue-100 text-blue-800', paye: 'bg-green-100 text-green-800' }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/compte/fournisseur" className="text-text-muted hover:text-green-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
        </Link>
        <h1 className="text-3xl font-bold text-secondary">Historique des Approvisionnements</h1>
      </div>

      {supplies.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-xl font-bold text-secondary mb-2">Aucun approvisionnement</h2>
          <p className="text-text-muted">Vous n&apos;avez pas encore effectué de livraison</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-secondary">Référence</th>
                <th className="text-left px-6 py-4 font-semibold text-secondary">Matériau</th>
                <th className="text-left px-6 py-4 font-semibold text-secondary">Quantité</th>
                <th className="text-left px-6 py-4 font-semibold text-secondary">Montant</th>
                <th className="text-left px-6 py-4 font-semibold text-secondary">Date</th>
                <th className="text-left px-6 py-4 font-semibold text-secondary">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {supplies.map((sp: any) => (
                <tr key={sp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-secondary">{sp.reference || '-'}</td>
                  <td className="px-6 py-4">{sp.materiau}</td>
                  <td className="px-6 py-4">{sp.quantite} {sp.unite}</td>
                  <td className="px-6 py-4 font-semibold text-green-600">{sp.montant.toFixed(2)} €</td>
                  <td className="px-6 py-4 text-text-muted">{new Date(sp.date).toLocaleDateString('fr-FR')}</td>
                  <td className="px-6 py-4"><span className={`text-xs px-3 py-1 rounded-full font-medium ${statutColors[sp.statut] || 'bg-gray-100'}`}>{statutLabels[sp.statut] || sp.statut}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
