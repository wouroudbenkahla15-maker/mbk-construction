import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, generateToken } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, nom, prenom, telephone, adresse, ville, codePostal, type, entreprise, siret } = body

    if (!email || !password || !nom || !prenom) {
      return NextResponse.json({ error: 'Champs obligatoires manquants' }, { status: 400 })
    }

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: 'Cet email est déjà utilisé' }, { status: 400 })
    }

    if ((type === 'B2B' || type === 'fournisseur') && (!entreprise || !siret)) {
      return NextResponse.json({ error: 'Les informations professionnelles sont requises' }, { status: 400 })
    }

    const user = await prisma.user.create({
      data: {
        email,
        password: hashPassword(password),
        nom,
        prenom,
        telephone: telephone || '',
        adresse: adresse || '',
        ville: ville || '',
        codePostal: codePostal || '',
        type: type || 'B2C',
        entreprise: entreprise || null,
        siret: siret || null,
        creditBalance: type === 'B2B' ? 10000 : 0
      }
    })

    if (type === 'B2B') {
      await prisma.transaction.create({
        data: {
          userId: user.id,
          montant: 10000,
          type: 'credit',
          description: 'Crédit de bienvenue B2B'
        }
      })
    }

    const token = generateToken({ id: user.id, email: user.email, type: user.type })

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        type: user.type,
        creditBalance: user.creditBalance
      }
    })
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de l\'inscription' }, { status: 500 })
  }
}
