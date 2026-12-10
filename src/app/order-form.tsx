'use client';

import { useActionState } from 'react';
import { placeOrder } from './actions';

export function OrderForm({ productId, stock }: { productId: number; stock: number }) {
  const [state, action, pending] = useActionState(placeOrder.bind(null, productId), null);

  return (
    <form action={action} className="flex items-center gap-2">
      <input
        name="quantity"
        type="number"
        min={1}
        max={stock}
        defaultValue={1}
        aria-label="จำนวน"
        className="w-16 rounded border px-2 py-1"
      />
      <button
        disabled={pending || stock === 0}
        className="rounded bg-foreground px-3 py-1 text-background disabled:opacity-40"
      >
        สั่งซื้อ
      </button>
      {state && <span role="status">{state.message}</span>}
    </form>
  );
}
