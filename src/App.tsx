import { useEffect, useState } from "react";
import "./App.css";
const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

interface Coin {
  id: string;
  name: string;
  current_price: number;
  image: string;
  symbol: string;
  price_change_percentage_24h: number;
  market_cap: number;
}

function CryptoList() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch data");

        const data = await res.json();
        setCoins(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  return (
    <div className="container mx-auto px-4 py-6">
      {loading && (
        <div className="text-center text-white text-xl">Loading ...</div>
      )}
      {error && <div className="text-center text-red-500 text-xl">{error}</div>}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {coins.map((coin) => (
            <div
              key={coin.id}
              className="bg-gray-900 rounded-lg p-4 hover:bg-gray-800 transition-colors"
            >
              <div className="flex gap-3 items-center">
                <img
                  className="w-10 h-10 sm:w-12 sm:h-12"
                  src={coin.image}
                  alt={coin.name}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-base sm:text-lg truncate">
                    {coin.name}
                  </p>
                  <p className="text-gray-400 text-sm uppercase">
                    {coin.symbol}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3">
                <p className="text-white font-bold text-lg">
                  ${coin.current_price.toLocaleString()}
                </p>
                <p
                  className={`font-bold text-lg ${coin.price_change_percentage_24h >= 0 ? "text-green-400" : "text-red-600"}`}
                >
                  {coin.price_change_percentage_24h >= 0 ? "+" : ""}
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </p>
                <p className="font-bold text-white text-lg">
                  Market Cap: {coin.market_cap.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CryptoList;
