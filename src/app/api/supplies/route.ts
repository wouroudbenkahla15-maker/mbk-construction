import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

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

  const user = await prisma.user.findUnique({ where: { id: payload.id } })
  if (user?.type !== 'fournisseur') {
    return NextResponse.json({ error: 'Accès réservé aux fournisseurs' }, { status: 403 })
  }

  const supplies = await prisma.supply.findMany({
    where: { fournisseurId: payload.id },
    orderBy: { date: 'desc' }
  })

  return NextResponse.json({ supplies })
}
