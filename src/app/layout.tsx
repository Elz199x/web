import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { logout } from './actions';
import './globals.css';
import { NotificationsLink, RealtimeSession } from './session';

export const metadata: Metadata = {
  title: 'MiniShop',
  description: 'โปรเจกต์ฝึกใช้ Claude Code',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="th">
      <body className="mx-auto max-w-2xl p-4">
        <nav className="mb-6 flex items-center gap-4 border-b pb-3">
          <Link href="/">สินค้า</Link>
          <Link href="/orders">คำสั่งซื้อ</Link>
          <Link href="/chat">แชท</Link>
          <Suspense fallback={<Link href="/notifications">แจ้งเตือน</Link>}>
            <NotificationsLink />
          </Suspense>
          <Link href="/login" className="ml-auto">
            เข้าสู่ระบบ
          </Link>
          <form action={logout}>
            <button>ออกจากระบบ</button>
          </form>
        </nav>
        <main>{children}</main>
        <Suspense>
          <RealtimeSession />
        </Suspense>
      </body>
    </html>
  );
}
