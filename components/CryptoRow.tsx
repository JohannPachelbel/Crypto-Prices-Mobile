import React from 'react';
import { TrendUpIcon, TrendDownIcon } from '../constants';
import type { RowDensity } from '../types';

interface CryptoRowProps {
  name: string;
  symbol?: string;
  price: number;
  change24h: number;
  change24hValue: number;
  currency?: 'USD' | 'RUB';
  density: RowDensity;
}

export const CryptoRow: React.FC<CryptoRowProps> = ({ name, symbol, price, change24h, change24hValue, currency, density }) => {
  const isPositive = change24h >= 0;
  
  const priceFormatter = new Intl.NumberFormat(currency === 'RUB' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: currency || 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: currency === 'RUB' || price >= 10 ? 2 : 4,
  });

  const changeValueFormatter = new Intl.NumberFormat(currency === 'RUB' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: currency || 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: 'always', // Automatically shows '+' for positive values
  });

  const densityStyles = {
    normal: {
      container: 'p-2.5',
      nameText: 'text-[15px]',
      symbolText: 'text-[13px]',
      priceText: 'text-[15px]',
      changeText: 'text-[13px]',
    },
    compact: {
      container: 'p-2',
      nameText: 'text-[13px]',
      symbolText: 'text-[11px]',
      priceText: 'text-[13px]',
      changeText: 'text-[11px]',
    },
    'super-compact': {
      container: 'p-1.5',
      nameText: 'text-[11px]',
      symbolText: 'text-[9px]',
      priceText: 'text-[11px]',
      changeText: 'text-[9px]',
    },
  };

  const styles = densityStyles[density];

  return (
    <div className={`flex items-center justify-between bg-stone-500/10 rounded-lg hover:bg-stone-500/20 transition-colors duration-200 ${styles.container}`}>
      <div className="flex items-center">
        <div>
          <p className={`font-bold text-amber-100 ${styles.nameText}`}>{name}</p>
          {symbol && <p className={`text-amber-400 ${styles.symbolText}`}>{symbol}</p>}
        </div>
      </div>
      <div className="text-right">
        <p className={`font-semibold text-amber-100 ${styles.priceText}`}>{priceFormatter.format(price)}</p>
        <div className={`flex items-center justify-end font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'} ${styles.changeText}`}>
          {isPositive ? <TrendUpIcon /> : <TrendDownIcon />}
          <span className="mr-2">{changeValueFormatter.format(change24hValue)}</span>
          <span>({isPositive ? '+' : ''}{change24h.toFixed(2)}%)</span>
        </div>
      </div>
    </div>
  );
};