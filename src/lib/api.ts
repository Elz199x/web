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

export type Me = { id: number; email: string; role: string };
export type Message = {
  id: number;
  customerId: number;
  senderId: number;
  body: string;
  createdAt: string;
};
export type Conversation = { customerId: number; email: string; lastMessage: Message };
export type Notification = {
  id: number;
  type: 'order' | 'stock' | 'chat';
  title: string;
  body: string;
  link: string;
  readAt: string | null;
  createdAt: string;
};

/** Null when signed out or the API is unreachable, so the layout still renders. */
async function getOptional<T>(path: string): Promise<T | null> {
  if (!(await cookies()).has(TOKEN_COOKIE)) return null;
  try {
    const res = await api(path);
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export const getMe = () => getOptional<Me>('/auth/me');
export const getNotifications = () =>
  getOptional<{ items: Notification[]; unread: number }>('/notifications');

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat('th-TH', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Asia/Bangkok',
  }).format(new Date(iso));
