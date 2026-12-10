'use client';

import { useActionState } from 'react';
import { sendMessage } from '../actions';

export function ChatForm({ customerId }: { customerId?: number }) {
  const [state, action, pending] = useActionState(sendMessage.bind(null, customerId), null);

  return (
    <form action={action} className="mt-4 flex gap-2">
      <input
        name="body"
        required
        maxLength={2000}
        autoComplete="off"
        aria-label="ข้อความ"
        // React resets the form after the action; keep the text if sending failed.
        defaultValue={state?.draft}
        className="flex-1 rounded border px-2 py-1"
      />
      <button
        disabled={pending}
        className="rounded bg-foreground px-3 py-1 text-background disabled:opacity-40"
      >
        ส่ง
      </button>
      {state && <p role="alert">{state.message}</p>}
    </form>
  );
}
