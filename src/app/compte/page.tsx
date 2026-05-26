'use client'
import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) { router.push('/connexion'); return }
    if (user && user.type === 'fournisseur') { router.push('/compte/fournisseur'); return }
    if (user) {
      const token = localStorage.getItem('token')
      fetch('/api/user', { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.json())
        .then(d => { setData(d.user); setLoading(false) })
        .catch(() => setLoading(false))
    }
  }, [user, authLoading, router])

  if (authLoading || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4 animate-spin">⏳</div>
        <p className="text-text-muted">Chargement de votre espace...</p>
      </div>
    )
  }

  if (!data) return null

  const statutLabels: Record<string, string> = {
    en_attente: 'En attente', confirmee: 'Confirmée', livraison: 'En livraison', livree: 'Livrée', annulee: 'Annulée'
  }
  const statutColors: Record<string, string> = {
    en_attente: 'bg-yellow-100 text-yellow-800', confirmee: 'bg-blue-100 text-blue-800',
    livraison: 'bg-purple-100 text-purple-800', livree: 'bg-green-100 text-green-800', annulee: 'bg-red-100 text-red-800'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary">Bonjour, {data.prenom} !</h1>
        <p className="text-text-muted">Bienvenue dans votre espace client</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {data.type === 'B2B' && (
          <div className="card p-6 bg-gradient-to-br from-primary to-primary-dark text-white">
            <p className="text-white/80 text-sm font-medium">Crédit disponible</p>
            <p className="text-3xl font-bold mt-1">{data.creditBalance.toFixed(2)} €</p>
            <Link href="/compte/credits" className="text-white/80 text-sm underline mt-2 inline-block">Voir l&apos;historique</Link>
          </div>
        )}
        <div className="card p-6">
          <p className="text-text-muted text-sm font-medium">Total commandes</p>
          <p className="text-3xl font-bold text-secondary mt-1">{data.orders?.length || 0}</p>
        </div>
        <div className="card p-6">
          <p className="text-text-muted text-sm font-medium">Type de compte</p>
          <p className="text-3xl font-bold text-secondary mt-1">{data.type === 'B2B' ? 'Professionnel' : 'Particulier'}</p>
        </div>
        <div className="card p-6">
          <p className="text-text-muted text-sm font-medium">Membre depuis</p>
          <p className="text-3xl font-bold text-secondary mt-1">{new Date(data.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Dernières commandes</h2>
          {data.orders?.length === 0 ? (
            <p className="text-text-muted text-center py-8">Aucune commande pour le moment</p>
          ) : (
            <div className="space-y-4">
              {data.orders?.map((order: any) => (
                <div key={order.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-secondary">Commande #{order.id}</p>
                      <p className="text-sm text-text-muted">{new Date(order.date).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statutColors[order.statut] || 'bg-gray-100'}`}>
                      {statutLabels[order.statut] || order.statut}
                    </span>
                  </div>
                  <div className="text-sm text-text-muted">
                    {order.items?.map((item: any, i: number) => (
                      <span key={i}>{item.product?.nom} x{item.quantite}{i < order.items.length - 1 ? ', ' : ''}</span>
                    ))}
                  </div>
                  <p className="text-right font-bold text-primary mt-2">{order.total.toFixed(2)} €</p>
                </div>
              ))}
            </div>
          )}
          {data.orders?.length > 0 && (
            <Link href="/compte/commandes" className="btn-outline w-full mt-4 !py-2 text-sm">Voir toutes les commandes</Link>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold text-secondary mb-4">Informations personnelles</h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-text-muted">Nom</span>
              <span className="font-medium">{data.prenom} {data.nom}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-text-muted">Email</span>
              <span className="font-medium">{data.email}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-text-muted">Téléphone</span>
              <span className="font-medium">{data.telephone || '-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-text-muted">Adresse</span>
              <span className="font-medium text-right">{data.adresse || '-'}</span>
            </div>
            {data.type === 'B2B' && (
              <>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-text-muted">Entreprise</span>
                  <span className="font-medium">{data.entreprise}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-text-muted">SIRET</span>
                  <span className="font-medium">{data.siret}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
