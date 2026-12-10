import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { api, formatBaht, type Order } from '@/lib/api';

export default function OrdersPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">คำสั่งซื้อของฉัน</h1>
      <Suspense fallback={<p>กำลังโหลด...</p>}>
        <OrderList />
      </Suspense>
    </>
  );
}

async function OrderList() {
  const res = await api('/orders');
  if (res.status === 401) redirect('/login');
  if (!res.ok) throw new Error('โหลดคำสั่งซื้อไม่สำเร็จ');
  const orders = (await res.json()) as Order[];

  if (orders.length === 0) return <p>ยังไม่มีคำสั่งซื้อ</p>;

  return (
    <ul className="divide-y">
      {orders.map((order) => (
        <li key={order.id} className="py-3">
          <p className="font-medium">
            #{order.id} · {formatBaht(order.total)} · {order.status}
          </p>
          <ul className="text-sm opacity-70">
            {order.items.map((item) => (
              <li key={item.id}>
                {item.product.name} × {item.quantity}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
