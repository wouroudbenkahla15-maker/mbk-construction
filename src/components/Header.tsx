'use client'
import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const { user, logout } = useAuth()
  const { itemCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">MBK</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-secondary">MBK</span>
              <span className="block text-xs text-text-muted -mt-1">Matériaux de Construction</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-text-dark hover:text-primary font-medium transition-colors">Accueil</Link>
            <Link href="/produits" className="text-text-dark hover:text-primary font-medium transition-colors">Produits</Link>
            <Link href="/a-propos" className="text-text-dark hover:text-primary font-medium transition-colors">À propos</Link>
            <Link href="/contact" className="text-text-dark hover:text-primary font-medium transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/panier" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <Link href="/compte" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="font-medium">{user.prenom}</span>
                </Link>
                <button onClick={logout} className="btn-primary !py-2 !px-4 text-sm">Déconnexion</button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link href="/connexion" className="btn-outline !py-2 !px-4 text-sm">Connexion</Link>
                <Link href="/inscription" className="btn-primary !py-2 !px-4 text-sm">Inscription</Link>
              </div>
            )}

            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" onClick={() => setMenuOpen(false)} className="block py-2 text-text-dark hover:text-primary font-medium">Accueil</Link>
            <Link href="/produits" onClick={() => setMenuOpen(false)} className="block py-2 text-text-dark hover:text-primary font-medium">Produits</Link>
            <Link href="/a-propos" onClick={() => setMenuOpen(false)} className="block py-2 text-text-dark hover:text-primary font-medium">À propos</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="block py-2 text-text-dark hover:text-primary font-medium">Contact</Link>
            {!user && (
              <div className="flex gap-3 pt-2 border-t">
                <Link href="/connexion" onClick={() => setMenuOpen(false)} className="btn-outline flex-1 text-center !py-2 text-sm">Connexion</Link>
                <Link href="/inscription" onClick={() => setMenuOpen(false)} className="btn-primary flex-1 text-center !py-2 text-sm">Inscription</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
