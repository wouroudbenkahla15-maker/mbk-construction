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

  const orders = await prisma.order.findMany({
    where: { userId: payload.id },
    include: {
      items: { include: { product: { select: { nom: true, image: true } } } }
    },
    orderBy: { date: 'desc' }
  })

  return NextResponse.json({ orders })
}

export async function POST(request: Request) {
  const authHeader = request.headers.get('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const token = authHeader.split(' ')[1]
  const payload = verifyToken(token)
  if (!payload) {
    return NextResponse.json({ error: 'Token invalide' }, { status: 401 })
  }

  try {
    const { items } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Panier vide' }, { status: 400 })
    }

    let total = 0
    const orderItems = []

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.id } })
      if (!product) {
        return NextResponse.json({ error: `Produit ${item.id} non trouvé` }, { status: 404 })
      }
      const itemTotal = product.prix * item.quantite
      total += itemTotal
      orderItems.push({
        productId: product.id,
        quantite: item.quantite,
        prix: product.prix
      })
    }

    const user = await prisma.user.findUnique({ where: { id: payload.id } })
    if (user?.type === 'B2B' && user.creditBalance < total) {
      return NextResponse.json({ error: 'Crédits insuffisants' }, { status: 400 })
    }

    const order = await prisma.order.create({
      data: {
        userId: payload.id,
        total,
        statut: 'confirmee',
        items: { create: orderItems }
      },
      include: { items: { include: { product: true } } }
    })

    if (user?.type === 'B2B') {
      await prisma.user.update({
        where: { id: payload.id },
        data: { creditBalance: { decrement: total } }
      })
      await prisma.transaction.create({
        data: {
          userId: payload.id,
          montant: -total,
          type: 'debit',
          description: `Commande #${order.id}`
        }
      })
    }

    return NextResponse.json({ order })
  } catch {
    return NextResponse.json({ error: 'Erreur lors de la création de la commande' }, { status: 500 })
  }
}
