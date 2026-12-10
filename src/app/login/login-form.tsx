'use client';

import { useActionState } from 'react';
import { login } from '../actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <form action={action} className="flex max-w-xs flex-col gap-3">
      <label className="flex flex-col gap-1">
        อีเมล
        <input name="email" type="email" required className="rounded border px-2 py-1" />
      </label>
      <label className="flex flex-col gap-1">
        รหัสผ่าน
        <input name="password" type="password" required className="rounded border px-2 py-1" />
      </label>
      <button disabled={pending} className="rounded bg-foreground px-3 py-1 text-background">
        เข้าสู่ระบบ
      </button>
      {state && <p role="alert">{state.message}</p>}
    </form>
  );
}
