'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const categories = [
  { nom: 'Granulats', description: 'Sable, gravier, concassé pour tous vos travaux', icone: '⛰️', count: 12 },
  { nom: 'Ciments & Liants', description: 'Ciment, chaux, plâtre pour maçonnerie', icone: '🏗️', count: 8 },
  { nom: 'Briques & Parpaings', description: 'Blocs béton, briques, hourdis', icone: '🧱', count: 15 },
  { nom: 'Carrelage & Revêtements', description: 'Carreaux, dallages, pavés', icone: '📐', count: 20 },
  { nom: 'Fer & Acier', description: 'Ronds à béton, treillis soudé, poutrelles', icone: '⚙️', count: 10 },
  { nom: 'Outillage & Équipement', description: 'Outils, échafaudages, brouettes', icone: '🔧', count: 25 },
]

const testimonials = [
  { nom: 'Ahmed B.', entreprise: 'BTP Solutions', avis: 'MBK est notre fournisseur attitré depuis 5 ans. Qualité constante et livraison toujours dans les délais.', note: 5 },
  { nom: 'Sophie M.', entreprise: 'Particulier', avis: 'J\'ai rénové ma maison avec les matériaux MBK. Excellent rapport qualité-prix et conseils professionnels.', note: 5 },
  { nom: 'Karim T.', entreprise: 'Groupe Immobilier Nour', avis: 'Pour nos chantiers d\'envergure, MBK répond toujours présent. Un partenaire fiable et réactif.', note: 5 },
]

const stats = [
  { value: '20+', label: 'Années d\'expérience' },
  { value: '500+', label: 'Clients satisfaits' },
  { value: '2000+', label: 'Produits disponibles' },
  { value: '48h', label: 'Livraison express' },
]

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])

  useEffect(() => {
    fetch('/api/products?featured=true')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.products || []))
      .catch(() => {})
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary to-primary/90 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">Livraison disponible sous 48h</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Vos Matériaux de<br />
                <span className="text-accent">Construction</span><br />
                à Prix Direct
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                MBK - Société Mohamed Ben Kahla, votre fournisseur expert en matériaux de construction 
                et de carrière. Particuliers et professionnels, bénéficiez de prix compétitifs 
                et d&apos;un service personnalisé.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/produits" className="btn-accent text-lg !px-8 !py-4">
                  Voir nos produits
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all text-lg inline-flex items-center gap-2">
                  Demander un devis
                </Link>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-4xl mb-3">🏗️</div>
                  <h3 className="font-semibold text-lg">Gros Œuvre</h3>
                  <p className="text-gray-300 text-sm">Fondations, dallages, structures</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-4xl mb-3">🏠</div>
                  <h3 className="font-semibold text-lg">Second Œuvre</h3>
                  <p className="text-gray-300 text-sm">Cloisons, isolation, finitions</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-4xl mb-3">⛰️</div>
                  <h3 className="font-semibold text-lg">Matériaux Carrière</h3>
                  <p className="text-gray-300 text-sm">Granulats, sable, gravier</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-4xl mb-3">🚚</div>
                  <h3 className="font-semibold text-lg">Livraison Rapide</h3>
                  <p className="text-gray-300 text-sm">Sur toute la région</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary -mt-2 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-title">Nos Catégories de Produits</h2>
            <p className="section-subtitle">
              Une gamme complète de matériaux pour tous vos projets, du petit chantier au grand ouvrage
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <Link key={i} href="/produits" className="group card p-6 hover:border-primary/20 border-2 border-transparent">
                <div className="text-5xl mb-4">{cat.icone}</div>
                <h3 className="text-xl font-bold text-secondary mb-2">{cat.nom}</h3>
                <p className="text-text-muted mb-3">{cat.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary font-medium">{cat.count} produits</span>
                  <span className="text-primary group-hover:translate-x-1 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why MBK */}
      <section className="py-20 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-title">Pourquoi Choisir MBK ?</h2>
            <p className="section-subtitle">Des avantages concrets pour tous vos projets</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icone: '💎', titre: 'Qualité Garantie', desc: 'Matériaux sélectionnés auprès des meilleures carrières et usines, conformes aux normes en vigueur.' },
              { icone: '💰', titre: 'Prix Compétitifs', desc: 'Grâce à nos partenariats directs, nous vous offrons les meilleurs tarifs du marché.' },
              { icone: '🎯', titre: 'Conseil Expert', desc: 'Notre équipe de professionnels vous guide dans le choix des matériaux adaptés à vos besoins.' },
              { icone: '🚚', titre: 'Livraison Rapide', desc: 'Livraison sur chantier sous 48h avec nos camions-grues et bennes adaptés.' },
              { icone: '📋', titre: 'Devis Gratuit', desc: 'Demandez un devis personnalisé en ligne gratuitement, réponse sous 24h.' },
              { icone: '🤝', titre: 'Service Client', desc: 'Un suivi personnalisé pour chaque client, du devis à la livraison.' },
            ].map((item, i) => (
              <div key={i} className="card p-8 text-center hover:-translate-y-1 transition-all duration-300">
                <div className="text-5xl mb-4">{item.icone}</div>
                <h3 className="text-xl font-bold text-secondary mb-3">{item.titre}</h3>
                <p className="text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B / B2C Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-title">Une Offre Adaptée à Chaque Profil</h2>
            <p className="section-subtitle">Que vous soyez professionnel du BTP ou particulier, nous avons la solution qu&apos;il vous faut</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-8 border-2 border-primary/20 hover:border-primary transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🏢</span>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-3">Professionnels (B2B)</h3>
              <ul className="space-y-3 mb-6">
                {['Crédit fournisseur personnalisé', 'Tarifs dégressifs selon volume', 'Livraison sur chantier prioritaire', 'Historique des achats détaillé', 'Devis et factures dématérialisés'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-dark">
                    <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/inscription" className="btn-primary w-full">Créer un compte pro</Link>
            </div>
            <div className="card p-8 border-2 border-accent/20 hover:border-accent transition-all">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🏡</span>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-3">Particuliers (B2C)</h3>
              <ul className="space-y-3 mb-6">
                {['Prix transparents sans surprise', 'Conseils personnalisés gratuits', 'Petites quantités disponibles', 'Compte client avec suivi commandes', 'Paiement sécurisé en ligne'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-dark">
                    <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/inscription" className="btn-accent w-full">Créer un compte particulier</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce que disent nos clients</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">La satisfaction de nos clients est notre plus belle récompense</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.note)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-200 italic mb-6">&ldquo;{t.avis}&rdquo;</p>
                <div>
                  <p className="font-semibold">{t.nom}</p>
                  <p className="text-sm text-gray-400">{t.entreprise}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à démarrer votre projet ?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd&apos;hui pour un devis gratuit et personnalisé. 
            Notre équipe est à votre écoute pour vous accompagner.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
              Demander un devis
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/produits" className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors">
              Voir le catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
