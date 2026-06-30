import { createContext, useContext, useState } from 'react';

const CurrencyContext = createContext(null);

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'BTC', symbol: '₿', name: 'Bitcoin' },
  { code: 'ETH', symbol: 'Ξ', name: 'Ethereum' },
];

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(
    localStorage.getItem('currency') || 'USD'
  );

  const currentCurrency = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const changeCurrency = (code) => {
    setCurrency(code);
    localStorage.setItem('currency', code);
  };

  const formatPrice = (value, minimumFractionDigits) => {
    if (value === null || value === undefined) return 'N/A';
    const num = Number(value);
    if (isNaN(num)) return 'N/A';

    if (currency === 'BTC' || currency === 'ETH') {
      return `${currentCurrency.symbol}${num.toFixed(8)}`;
    }

    // Auto determine decimals
    let decimals = minimumFractionDigits;
    if (decimals === undefined) {
      if (Math.abs(num) >= 1000) decimals = 2;
      else if (Math.abs(num) >= 1) decimals = 4;
      else if (Math.abs(num) >= 0.01) decimals = 6;
      else decimals = 8;
    }

    return `${currentCurrency.symbol}${num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        currentCurrency,
        currencies: CURRENCIES,
        changeCurrency,
        formatPrice,
        symbol: currentCurrency.symbol,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within CurrencyProvider');
  return context;
};

export default CurrencyContext;
