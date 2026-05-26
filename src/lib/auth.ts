import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET || 'mbk-construction-secret-key-2024'

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10)
}

export function comparePassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash)
}

export function generateToken(payload: { id: number; email: string; type: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): { id: number; email: string; type: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: number; email: string; type: string }
  } catch {
    return null
  }
}
