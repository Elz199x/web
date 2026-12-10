import Link from 'next/link';
import { Suspense } from 'react';
import { api, formatBaht, type Page, type Product } from '@/lib/api';
import { OrderForm } from './order-form';

export default function Home({ searchParams }: PageProps<'/'>) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">สินค้า</h1>
      <Suspense fallback={<p>กำลังโหลด...</p>}>
        <ProductList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ProductList({ searchParams }: Pick<PageProps<'/'>, 'searchParams'>) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const res = await api(`/products?page=${page}`);
  if (!res.ok) throw new Error('โหลดสินค้าไม่สำเร็จ');
  const { items, total, limit } = (await res.json()) as Page<Product>;

  return (
    <>
      <ul className="divide-y">
        {items.map((product) => (
          <li key={product.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="text-sm opacity-70">
                {formatBaht(product.price)} · เหลือ {product.stock}
              </p>
            </div>
            <OrderForm productId={product.id} stock={product.stock} />
          </li>
        ))}
      </ul>
      <nav className="mt-4 flex gap-4">
        {page > 1 && <Link href={`/?page=${page - 1}`}>← ก่อนหน้า</Link>}
        {page * limit < total && <Link href={`/?page=${page + 1}`}>ถัดไป →</Link>}
      </nav>
    </>
  );
}
