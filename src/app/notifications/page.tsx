import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { formatDateTime, getNotifications } from '@/lib/api';
import { markNotificationsRead } from '../actions';

export default function NotificationsPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">การแจ้งเตือน</h1>
      <Suspense fallback={<p>กำลังโหลด...</p>}>
        <NotificationList />
      </Suspense>
    </>
  );
}

async function NotificationList() {
  const notifications = await getNotifications();
  if (!notifications) redirect('/login');
  const { items, unread } = notifications;

  if (items.length === 0) return <p>ยังไม่มีการแจ้งเตือน</p>;

  return (
    <>
      {unread > 0 && (
        <form action={markNotificationsRead}>
          <button className="rounded border px-3 py-1">อ่านทั้งหมดแล้ว</button>
        </form>
      )}
      <ul className="divide-y">
        {items.map((item) => (
          <li key={item.id} className={`py-3 ${item.readAt ? 'opacity-60' : ''}`}>
            <Link href={item.link}>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm">{item.body}</p>
              <p className="text-xs opacity-60">{formatDateTime(item.createdAt)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
