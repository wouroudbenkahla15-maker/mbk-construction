'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function ProductDetail({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<any>(null)
  const { addItem } = useCart()

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then(r => r.json())
      .then(d => setProduct(d.product))
      .catch(() => {})
  }, [params.id])

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4 animate-spin">⏳</div>
        <p className="text-text-muted">Chargement...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/produits" className="inline-flex items-center gap-2 text-text-muted hover:text-primary mb-8 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
        </svg>
        Retour aux produits
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-8xl">
          <span>🧱</span>
        </div>

        <div>
          <div className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full mb-4">
            {product.category?.nom}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{product.nom}</h1>
          <p className="text-text-muted text-lg mb-6">{product.description}</p>

          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-4xl font-bold text-primary">{product.prix.toFixed(2)} €</span>
            <span className="text-text-muted text-lg">/{product.unite}</span>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <span className={`w-3 h-3 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
              {product.stock > 0 ? 'En stock' : 'Rupture de stock'}
            </div>
          </div>

          <button onClick={() => addItem(product)} className="btn-primary text-lg !px-8 !py-4 w-full sm:w-auto">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            Ajouter au panier
          </button>

          <div className="mt-8 p-6 bg-bg-light rounded-2xl">
            <h3 className="font-bold text-secondary mb-3">Détails du produit</h3>
            <ul className="space-y-2 text-text-muted">
              <li className="flex justify-between"><span>Catégorie</span><span className="text-text-dark font-medium">{product.category?.nom}</span></li>
              <li className="flex justify-between"><span>Prix unitaire</span><span className="text-text-dark font-medium">{product.prix.toFixed(2)} € / {product.unite}</span></li>
              <li className="flex justify-between"><span>Disponibilité</span><span className="text-text-dark font-medium">{product.stock > 0 ? 'En stock' : 'Sur commande'}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
