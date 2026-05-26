import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const categoryId = searchParams.get('categoryId')
  const featured = searchParams.get('featured')

  const where: any = {}
  if (categoryId) where.categoryId = parseInt(categoryId)
  if (featured === 'true') where.featured = true

  const products = await prisma.product.findMany({
    where,
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  })

  return NextResponse.json({ products })
}
