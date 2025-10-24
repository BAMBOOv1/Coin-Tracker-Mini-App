import React from "react";
import { Coin } from "@/types/coin";
import CoinCard from "@/components/CoinCard";

type Props = Readonly<{
  coins: Coin[];
  onSelect: (c: Coin) => void;
}>;

export default function CoinsGrid({ coins, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {coins.map((coin) => (
        <CoinCard key={coin.id} coin={coin} onClick={() => onSelect(coin)} />
      ))}
    </div>
  );
}
