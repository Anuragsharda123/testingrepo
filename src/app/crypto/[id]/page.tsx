// app/crypto/[id]/page.tsx
import { api } from "../../../lib/api";

interface Props {
  params: { id: string };
}

export default async function CryptoDetailsPage({ params }: Props) {
  // SSR always fetch fresh data
  const res = await api.get(`/coins/${params.id}`);
  const coin = res.data;

  return (
    <div>
      <h2>{coin.name}</h2>
      <img src={coin.image.large} alt={coin.name} width={64} height={64} />
      <p>Symbol: {coin.symbol.toUpperCase()}</p>
      <p>Market Cap Rank: {coin.market_cap_rank}</p>
      <p>Current Price: ${coin.market_data.current_price.usd}</p>
      <p
        dangerouslySetInnerHTML={{
          __html: coin.description.en.split(". ")[0] + ".",
        }}
      />
    </div>
  );
}
