// app/page.tsx
import { api } from '../lib/api';
import { Crypto } from '../types/crypto';
import Link from 'next/link';

export const revalidate = 60; 


export default async function HomePage() {
  const res = await api.get('/coins/markets', {
    params: { vs_currency: 'usd', per_page: 10 },
  });
  const coins: Crypto[] = res.data;

  return (
    <div>
      <h2>Top 10 Cryptos (updated every 60s)</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {coins.map((coin) => (
          <li key={coin.id} style={{ margin: '1rem 0' }}>
            <Link href={`/crypto/${coin.id}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={coin.image} alt={coin.name} width={30} height={30} />
                <strong>{coin.name}</strong> – ${coin.current_price}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
