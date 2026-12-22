import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/admin-auth'
import { readVersion } from '@/lib/content'

export const dynamic = 'force-dynamic'

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: 'signed_out' }, { status: 401 })
  const content = readVersion(params.id)
  if (!content) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json({ content })
}
