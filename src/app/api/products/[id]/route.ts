import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(params.id) },
    include: { category: true }
  })

  if (!product) {
    return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
  }

  return NextResponse.json({ product })
}
