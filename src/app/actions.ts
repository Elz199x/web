'use server';

import { refresh } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { api, TOKEN_COOKIE } from '@/lib/api';

export type FormState = { message: string } | null;

export async function login(_state: FormState, formData: FormData): Promise<FormState> {
  const res = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: formData.get('email'),
      password: formData.get('password'),
    }),
  });
  if (!res.ok) return { message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' };

  const { accessToken } = (await res.json()) as { accessToken: string };
  (await cookies()).set(TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
  redirect('/');
}

export async function logout() {
  (await cookies()).delete(TOKEN_COOKIE);
  redirect('/');
}

export async function placeOrder(
  productId: number,
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const res = await api('/orders', {
    method: 'POST',
    body: JSON.stringify({
      items: [{ productId, quantity: Number(formData.get('quantity')) }],
    }),
  });
  if (res.status === 401) redirect('/login');
  if (!res.ok) return { message: 'สั่งซื้อไม่สำเร็จ ตรวจสอบจำนวนสต็อก' };

  refresh();
  return { message: 'สั่งซื้อแล้ว' };
}
