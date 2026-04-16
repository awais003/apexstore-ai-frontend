'use server'

import { cookies } from 'next/headers'

export async function saveSession(token: string, role: string) {
  const cookieStore = await cookies()
  cookieStore.set('access_token', token)
  cookieStore.set('role', role)
}