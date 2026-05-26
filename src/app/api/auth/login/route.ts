import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { comparePassword, generateToken } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email et mot de passe requis' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user || !comparePassword(password, user.password)) {
      return NextResponse.json({ error: 'Email ou mot de passe incorrect' }, { status: 401 })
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
  } catch {
    return NextResponse.json({ error: 'Erreur lors de la connexion' }, { status: 500 })
  }
}
