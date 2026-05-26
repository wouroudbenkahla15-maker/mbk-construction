'use client'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

export default function CartPage() {
  const { user } = useAuth()
  const { items, updateQuantity, removeItem, clearCart, total, itemCount } = useCart()
  const router = useRouter()
  const [ordering, setOrdering] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleOrder = async () => {
    if (!user) { router.push('/connexion'); return }
    setOrdering(true)
    setError('')

    const token = localStorage.getItem('token')
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ items: items.map(i => ({ id: i.id, quantite: i.quantite })) })
    })
    const data = await res.json()

    if (res.ok) {
      setSuccess(true)
      setTimeout(() => { clearCart(); router.push('/compte/commandes') }, 2000)
    } else {
      setError(data.error || 'Erreur lors de la commande')
    }
    setOrdering(false)
  }

  if (success) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-secondary mb-2">Commande réussie !</h1>
        <p className="text-text-muted">Redirection vers vos commandes...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="section-title">Mon Panier</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-bold text-secondary mb-2">Votre panier est vide</h2>
          <p className="text-text-muted mb-6">Découvrez nos produits et ajoutez-les à votre panier</p>
          <Link href="/produits" className="btn-primary">Voir les produits</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-3xl shrink-0">
                  🧱
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/produits/${item.id}`} className="font-semibold text-secondary hover:text-primary transition-colors">{item.nom}</Link>
                  <p className="text-sm text-text-muted">{item.prix.toFixed(2)} € / {item.unite}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantite - 1)} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">-</button>
                  <span className="w-8 text-center font-medium">{item.quantite}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantite + 1)} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">+</button>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{(item.prix * item.quantite).toFixed(2)} €</p>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-xl font-bold text-secondary mb-4">Résumé</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-text-muted">
                  <span>{itemCount} article(s)</span>
                  <span>{total.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Livraison</span>
                  <span className="text-green-600">Offerteinclus</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{total.toFixed(2)} €</span>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm mb-4">{error}</div>
              )}

              <button onClick={handleOrder} disabled={ordering} className="btn-primary w-full text-lg">
                {ordering ? 'Commande en cours...' : (user ? 'Passer la commande' : 'Connectez-vous pour commander')}
              </button>

              <button onClick={clearCart} className="w-full text-center text-sm text-text-muted hover:text-red-500 mt-4 transition-colors">
                Vider le panier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
