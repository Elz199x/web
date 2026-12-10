import { cookies } from 'next/headers';

const API_URL = process.env.API_URL ?? 'http://localhost:3001';

export const TOKEN_COOKIE = 'token';

export type Product = { id: number; name: string; price: number; stock: number };
export type Page<T> = { items: T[]; total: number; page: number; limit: number };
export type Order = {
  id: number;
  status: string;
  total: number;
  createdAt: string;
  items: { id: number; quantity: number; unitPrice: number; product: Product }[];
};

/** Server-only fetch helper. Adds the user's token when there is one. */
export async function api(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...init.headers,
    },
  });
}

export const formatBaht = (satang: number) =>
  new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(satang / 100);
