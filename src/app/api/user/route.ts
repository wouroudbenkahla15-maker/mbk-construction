import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

export async function GET(request: Request) {
  const authHeader = request.headers.get('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const token = authHeader.split(' ')[1]
  const payload = verifyToken(token)
  if (!payload) {
    return NextResponse.json({ error: 'Token invalide' }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.id },
    select: {
      id: true, email: true, nom: true, prenom: true, telephone: true,
      adresse: true, ville: true, codePostal: true, type: true,
      entreprise: true, siret: true, creditBalance: true, createdAt: true,
      orders: {
        orderBy: { date: 'desc' },
        take: 5,
        include: {
          items: { include: { product: { select: { nom: true } } } }
        }
      },
      supplies: {
        orderBy: { date: 'desc' },
        take: 10
      },
      transactions: { orderBy: { date: 'desc' }, take: 10 }
    }
  })

  if (!user) {
    return NextResponse.json({ error: 'Utilisateur non trouvé' }, { status: 404 })
  }

  return NextResponse.json({ user })
}
