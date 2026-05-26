'use client'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function CoordinationPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) { router.push('/connexion'); return }
    if (user && user.type !== 'fournisseur') { router.push('/compte'); return }
  }, [user, authLoading, router])

  if (authLoading) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center"><div className="text-6xl mb-4 animate-spin">⏳</div><p className="text-text-muted">Chargement...</p></div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/compte/fournisseur" className="text-text-muted hover:text-green-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
        </Link>
        <h1 className="text-3xl font-bold text-secondary">Coordination avec MBK</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-8">
          <div className="text-5xl mb-4">📅</div>
          <h2 className="text-xl font-bold text-secondary mb-3">Planning des livraisons</h2>
          <p className="text-text-muted mb-4">Consultez le calendrier des prochaines livraisons prévues et gérez vos rendez-vous avec l&apos;équipe MBK.</p>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-green-800 font-medium">Prochaine livraison prévue</p>
            <p className="text-green-600 text-sm mt-1">Aucune livraison programmée pour le moment</p>
          </div>
        </div>

        <div className="card p-8">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-xl font-bold text-secondary mb-3">Commandes en cours</h2>
          <p className="text-text-muted mb-4">MBK vous a confié des commandes. Suivez ici leur état d&apos;avancement.</p>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-blue-800 font-medium">Commandes actives</p>
            <p className="text-blue-600 text-sm mt-1">Aucune commande en cours actuellement</p>
          </div>
        </div>

        <div className="card p-8">
          <div className="text-5xl mb-4">📞</div>
          <h2 className="text-xl font-bold text-secondary mb-3">Contact MBK</h2>
          <p className="text-text-muted mb-4">Besoin de coordonner une livraison ? Contactez notre équipe logistique.</p>
          <div className="space-y-2 text-sm">
            <p><span className="font-medium text-secondary">Responsable logistique :</span> M. Karim Benali</p>
            <p><span className="font-medium text-secondary">Téléphone :</span> +33 1 23 45 67 89</p>
            <p><span className="font-medium text-secondary">Email :</span> logistique@mbk-construction.fr</p>
            <p><span className="font-medium text-secondary">Horaires :</span> Lun-Ven 7h30-17h30</p>
          </div>
        </div>

        <div className="card p-8">
          <div className="text-5xl mb-4">📄</div>
          <h2 className="text-xl font-bold text-secondary mb-3">Documents & Conformité</h2>
          <p className="text-text-muted mb-4">Accédez à vos documents : bons de livraison, factures, certificats de conformité.</p>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-text-muted">Aucun document disponible pour le moment</p>
          </div>
        </div>
      </div>

      <div className="mt-8 card p-8 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <h2 className="text-2xl font-bold mb-2">Un problème ? Une question ?</h2>
        <p className="text-white/80 mb-4">Notre équipe est dédiée à nos fournisseurs partenaires. Contactez-nous à tout moment.</p>
        <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Nous écrire
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  )
}
