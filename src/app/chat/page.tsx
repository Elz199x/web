import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { api, formatDateTime, getMe, type Conversation, type Message } from '@/lib/api';
import { ChatForm } from './chat-form';

export default function ChatPage({ searchParams }: PageProps<'/chat'>) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">แชท</h1>
      <Suspense fallback={<p>กำลังโหลด...</p>}>
        <Chat searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Chat({ searchParams }: Pick<PageProps<'/chat'>, 'searchParams'>) {
  const me = await getMe();
  if (!me) redirect('/login');

  const isAdmin = me.role === 'admin';
  const customerId = isAdmin ? Number((await searchParams).customerId) || undefined : undefined;
  if (isAdmin && !customerId) return <Conversations />;

  const res = await api(`/chat/messages${customerId ? `?customerId=${customerId}` : ''}`);
  if (!res.ok) throw new Error('โหลดข้อความไม่สำเร็จ');
  const messages = (await res.json()) as Message[];

  return (
    <>
      {isAdmin && <Link href="/chat">← ทุกการสนทนา</Link>}
      {messages.length === 0 && <p>ยังไม่มีข้อความ</p>}
      <ul className="flex flex-col gap-2">
        {messages.map((message) => (
          <li
            key={message.id}
            className={`max-w-[80%] rounded border px-3 py-2 ${
              message.senderId === me.id ? 'self-end' : 'self-start'
            }`}
          >
            <p className="break-words whitespace-pre-wrap">{message.body}</p>
            <p className="text-xs opacity-60">{formatDateTime(message.createdAt)}</p>
          </li>
        ))}
      </ul>
      <ChatForm customerId={customerId} />
    </>
  );
}

async function Conversations() {
  const res = await api('/chat/conversations');
  if (!res.ok) throw new Error('โหลดการสนทนาไม่สำเร็จ');
  const conversations = (await res.json()) as Conversation[];

  if (conversations.length === 0) return <p>ยังไม่มีการสนทนา</p>;

  return (
    <ul className="divide-y">
      {conversations.map(({ customerId, email, lastMessage }) => (
        <li key={customerId} className="py-3">
          <Link href={`/chat?customerId=${customerId}`}>
            <p className="font-medium">{email}</p>
            <p className="truncate text-sm opacity-70">{lastMessage.body}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
