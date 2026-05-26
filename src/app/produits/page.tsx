'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCat, setSelectedCat] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const { addItem } = useCart()

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(d => setCategories(d.categories || [])).catch(() => {})
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (selectedCat) params.set('categoryId', String(selectedCat))
    fetch(`/api/products?${params}`).then(r => r.json()).then(d => setProducts(d.products || [])).catch(() => {})
  }, [selectedCat])

  const filtered = products.filter(p =>
    p.nom.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="section-title">Nos Produits</h1>
        <p className="section-subtitle">Découvrez notre gamme complète de matériaux de construction</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-72 shrink-0">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="mb-4"
            />
            <h3 className="font-bold text-secondary mb-3">Catégories</h3>
            <div className="space-y-2">
              <button onClick={() => setSelectedCat(null)}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${!selectedCat ? 'bg-primary text-white font-medium' : 'hover:bg-gray-100 text-text-dark'}`}>
                Tous les produits
              </button>
              {categories.map((cat: any) => (
                <button key={cat.id} onClick={() => setSelectedCat(cat.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCat === cat.id ? 'bg-primary text-white font-medium' : 'hover:bg-gray-100 text-text-dark'}`}>
                  {cat.nom} ({cat._count.products})
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-xl text-text-muted">Aucun produit trouvé</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((product: any) => (
                <div key={product.id} className="card group">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-6xl relative overflow-hidden">
                    <span>🧱</span>
                    <div className="absolute top-3 right-3 bg-primary text-white text-xs px-2 py-1 rounded-full font-medium">
                      {product.category?.nom}
                    </div>
                  </div>
                  <div className="p-5">
                    <Link href={`/produits/${product.id}`}>
                      <h3 className="font-bold text-secondary text-lg mb-2 group-hover:text-primary transition-colors">{product.nom}</h3>
                    </Link>
                    <p className="text-text-muted text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-primary">{product.prix.toFixed(2)} €</span>
                        <span className="text-text-muted text-sm">/{product.unite}</span>
                      </div>
                      <button onClick={() => addItem(product)} className="btn-primary !py-2 !px-3 text-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
