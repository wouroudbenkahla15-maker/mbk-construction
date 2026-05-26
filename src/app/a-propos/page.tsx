import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-secondary to-secondary/90 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">À Propos de MBK</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Société Mohamed Ben Kahla – Votre expert en matériaux de construction et de carrière depuis 2003
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title">Notre Histoire</h2>
              <p className="text-text-muted leading-relaxed mb-4">
                Fondée en 2003 par Mohamed Ben Kahla, MBK est née d&apos;une vision : offrir aux professionnels 
                du BTP et aux particuliers des matériaux de construction de qualité à des prix compétitifs.
              </p>
              <p className="text-text-muted leading-relaxed mb-4">
                Depuis plus de 20 ans, nous nous sommes imposés comme un acteur incontournable dans la 
                distribution de matériaux de construction et de carrière en Île-de-France.
              </p>
              <p className="text-text-muted leading-relaxed">
                Notre engagement : qualité, fiabilité et service personnalisé pour chaque client, 
                qu&apos;il s&apos;agisse d&apos;un grand groupe de construction ou d&apos;un particulier qui rénove sa maison.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-96 flex items-center justify-center">
              <span className="text-9xl">🏗️</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-title">Nos Valeurs</h2>
            <p className="section-subtitle">Des principes qui guident notre action au quotidien</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icone: '🎯', titre: 'Excellence', desc: 'Nous sélectionnons rigoureusement nos produits pour garantir une qualité optimale à nos clients.' },
              { icone: '🤝', titre: 'Confiance', desc: 'La transparence et l\'honnêteté sont au cœur de nos relations avec nos clients et partenaires.' },
              { icone: '💡', titre: 'Innovation', desc: 'Nous investissons dans les outils numériques pour offrir une expérience d\'achat moderne et efficace.' },
            ].map((v, i) => (
              <div key={i} className="card p-8 text-center">
                <div className="text-5xl mb-4">{v.icone}</div>
                <h3 className="text-xl font-bold text-secondary mb-3">{v.titre}</h3>
                <p className="text-text-muted">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Prêt à travailler avec nous ?</h2>
          <p className="text-white/80 mb-8 text-lg">Contactez notre équipe pour un devis personnalisé</p>
          <Link href="/contact" className="bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
            Nous contacter
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
