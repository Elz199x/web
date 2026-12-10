'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { getSocketTicket } from './actions';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:3002';
const RETRY_MS = 5000;
/** One chat message raises two events; refetch once for both. */
const REFRESH_MS = 300;
/** Spreads refetches out when every client reconnects after a server restart. */
const RECONNECT_SPREAD_MS = 3000;

type Toast = { id: number; title: string; body: string; link: string };

/** Refetches server data on every event and shows new notifications. */
export function Realtime() {
  const router = useRouter();
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    let retry: ReturnType<typeof setTimeout> | undefined;
    let pending: ReturnType<typeof setTimeout> | undefined;
    const refresh = (delay = REFRESH_MS) => {
      pending ??= setTimeout(() => {
        pending = undefined;
        router.refresh();
      }, delay);
    };
    let connectedBefore = false;

    const socket = io(SOCKET_URL, {
      transports: ['websocket'],
      // Called on every (re)connect, so each attempt uses a fresh ticket.
      auth: (send) => {
        getSocketTicket()
          .then((token) => send({ token }))
          .catch(() => send({}));
      },
    });

    // Events are not replayed: refetch whatever was missed while offline.
    socket.on('connect', () => {
      // The page is already fresh on the first connect.
      if (connectedBefore) refresh(Math.random() * RECONNECT_SPREAD_MS);
      connectedBefore = true;
    });
    socket.on('chat:message', () => refresh());
    socket.on('notification', (notification: Toast) => {
      setToast(notification);
      refresh();
    });
    // The client does not retry by itself when the server refuses the handshake.
    socket.on('connect_error', () => {
      if (!socket.active) retry = setTimeout(() => socket.connect(), RETRY_MS);
    });

    return () => {
      clearTimeout(retry);
      clearTimeout(pending);
      socket.disconnect();
    };
  }, [router]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), RETRY_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div role="status" className="fixed right-4 bottom-4 max-w-xs">
      {toast && (
        <Link
          href={toast.link}
          onClick={() => setToast(null)}
          className="block rounded border bg-background p-3 shadow"
        >
          <p className="font-medium">{toast.title}</p>
          <p className="text-sm opacity-70">{toast.body}</p>
        </Link>
      )}
    </div>
  );
}
