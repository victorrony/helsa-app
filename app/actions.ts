'use server';

import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(prevState: any, formData: FormData) {
  const code = formData.get('code') as string;

  if (!code) {
    return { error: 'Please enter an access code.' };
  }

  const user = await prisma.user?.findUnique({
    where: { accessCode: code },
  });

  if (!user) {
    return { error: 'Invalid access code.' };
  }

  // Set cookie
  const cookieStore = await cookies();
  cookieStore.set('auth_user', user.id.toString(), {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });

  redirect('/');
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_user');
  redirect('/login');
}
