import Link from 'next/link';
import { getMe, getNotifications } from '@/lib/api';
import { Realtime } from './realtime';

/** Opens the socket only for a signed-in user. */
export async function RealtimeSession() {
  const me = await getMe();
  // The key reconnects the socket when a different user signs in.
  return me && <Realtime key={me.id} />;
}

export async function NotificationsLink() {
  const notifications = await getNotifications();
  const unread = notifications?.unread ?? 0;
  return <Link href="/notifications">แจ้งเตือน{unread > 0 && ` (${unread})`}</Link>;
}
