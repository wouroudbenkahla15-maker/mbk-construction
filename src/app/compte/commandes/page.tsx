'use client'
import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) { router.push('/connexion'); return }
    if (user) {
      const token = localStorage.getItem('token')
      fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.json())
        .then(d => { setOrders(d.orders || []); setLoading(false) })
        .catch(() => setLoading(false))
    }
  }, [user, authLoading, router])

  if (authLoading || loading) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center"><div className="text-6xl mb-4 animate-spin">⏳</div><p className="text-text-muted">Chargement...</p></div>
  }

  const statutLabels: Record<string, string> = {
    en_attente: 'En attente', confirmee: 'Confirmée', livraison: 'En livraison', livree: 'Livrée', annulee: 'Annulée'
  }
  const statutColors: Record<string, string> = {
    en_attente: 'bg-yellow-100 text-yellow-800', confirmee: 'bg-blue-100 text-blue-800',
    livraison: 'bg-purple-100 text-purple-800', livree: 'bg-green-100 text-green-800', annulee: 'bg-red-100 text-red-800'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/compte" className="text-text-muted hover:text-primary transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
        </Link>
        <h1 className="text-3xl font-bold text-secondary">Mes Commandes</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-xl font-bold text-secondary mb-2">Aucune commande</h2>
          <p className="text-text-muted mb-6">Vous n&apos;avez pas encore passé de commande</p>
          <Link href="/produits" className="btn-primary">Découvrir nos produits</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div>
                  <p className="text-lg font-bold text-secondary">Commande #{order.id}</p>
                  <p className="text-sm text-text-muted">{new Date(order.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <span className={`text-sm px-3 py-1 rounded-full font-medium ${statutColors[order.statut] || 'bg-gray-100'}`}>
                  {statutLabels[order.statut] || order.statut}
                </span>
              </div>
              <div className="border-t border-gray-100 pt-4">
                {order.items?.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between items-center py-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🧱</span>
                      <div>
                        <p className="font-medium text-secondary">{item.product?.nom}</p>
                        <p className="text-sm text-text-muted">{item.prix.toFixed(2)} € x {item.quantite}</p>
                      </div>
                    </div>
                    <p className="font-bold text-primary">{(item.prix * item.quantite).toFixed(2)} €</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 mt-2 flex justify-between items-center">
                <span className="text-text-muted">{order.items?.length || 0} article(s)</span>
                <span className="text-xl font-bold text-primary">{order.total.toFixed(2)} €</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
