'use client'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', sujet: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (res.ok) setSent(true)
  }

  return (
    <>
      <section className="bg-gradient-to-br from-secondary to-secondary/90 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-Nous</h1>
          <p className="text-xl text-gray-200">Une question ? Un devis ? Notre équipe est à votre écoute</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="section-title">Envoyez-nous un message</h2>
              <p className="text-text-muted mb-8">Remplissez le formulaire et nous vous répondrons sous 24h</p>

              {sent ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message envoyé !</h3>
                  <p className="text-green-600">Nous vous répondrons dans les plus brefs délais.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1">Nom *</label>
                      <input required value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Votre nom" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1">Email *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="votre@email.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Téléphone</label>
                    <input value={form.telephone} onChange={e => setForm({ ...form, telephone: e.target.value })} placeholder="Votre numéro" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Sujet</label>
                    <select value={form.sujet} onChange={e => setForm({ ...form, sujet: e.target.value })}>
                      <option value="">Sélectionnez un sujet</option>
                      <option value="devis">Demande de devis</option>
                      <option value="info">Information produit</option>
                      <option value="commande">Suivi de commande</option>
                      <option value="reclamation">Réclamation</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Votre message..." />
                  </div>
                  <button type="submit" className="btn-primary text-lg w-full sm:w-auto">
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>

            <div>
              <h2 className="section-title">Nos Coordonnées</h2>
              <div className="space-y-6 mb-10">
                {[
                  { icone: '📍', titre: 'Adresse', contenu: '123 Rue des Artisans, 75000 Paris' },
                  { icone: '📞', titre: 'Téléphone', contenu: '+33 1 23 45 67 89' },
                  { icone: '📧', titre: 'Email', contenu: 'contact@mbk-construction.fr' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-xl shrink-0">{item.icone}</div>
                    <div>
                      <h3 className="font-semibold text-secondary">{item.titre}</h3>
                      <p className="text-text-muted">{item.contenu}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="section-title">Horaires d&apos;Ouverture</h2>
              <div className="bg-bg-light rounded-2xl p-6">
                <div className="space-y-3">
                  <div className="flex justify-between pb-2 border-b border-gray-200">
                    <span className="font-medium">Lundi - Vendredi</span>
                    <span className="text-text-muted">7h30 - 17h30</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-gray-200">
                    <span className="font-medium">Samedi</span>
                    <span className="text-text-muted">8h00 - 12h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Dimanche</span>
                    <span className="text-red-500">Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
