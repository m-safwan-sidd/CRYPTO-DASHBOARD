/**
 * Format large numbers with abbreviations (K, M, B, T)
 */
export const formatNumber = (num, decimals = 2) => {
  if (num === null || num === undefined) return 'N/A';
  const n = Number(num);
  if (isNaN(n)) return 'N/A';

  if (Math.abs(n) >= 1e12) return `${(n / 1e12).toFixed(decimals)}T`;
  if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(decimals)}B`;
  if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(decimals)}M`;
  if (Math.abs(n) >= 1e3) return `${(n / 1e3).toFixed(decimals)}K`;
  return n.toFixed(decimals);
};

/**
 * Format price with auto decimals
 */
export const formatPrice = (price, currency = 'USD') => {
  if (price === null || price === undefined) return 'N/A';
  const n = Number(price);
  if (isNaN(n)) return 'N/A';

  const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', BTC: '₿', ETH: 'Ξ' };
  const symbol = symbols[currency] || '$';

  let decimals;
  if (Math.abs(n) >= 1000) decimals = 2;
  else if (Math.abs(n) >= 1) decimals = 4;
  else if (Math.abs(n) >= 0.01) decimals = 6;
  else decimals = 8;

  return `${symbol}${n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

/**
 * Format percentage change with sign
 */
export const formatPercent = (value, decimals = 2) => {
  if (value === null || value === undefined) return 'N/A';
  const n = Number(value);
  if (isNaN(n)) return 'N/A';
  const sign = n >= 0 ? '+' : '';
  return `${sign}${n.toFixed(decimals)}%`;
};

/**
 * Format market cap
 */
export const formatMarketCap = (value, symbol = '$') => {
  if (!value) return 'N/A';
  const n = Number(value);
  if (n >= 1e12) return `${symbol}${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `${symbol}${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${symbol}${(n / 1e6).toFixed(2)}M`;
  return `${symbol}${n.toLocaleString()}`;
};

/**
 * Format date
 */
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  });
};

/**
 * Format relative time
 */
export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
};

/**
 * Get percentage color class
 */
export const getPriceChangeClass = (value) => {
  if (value === null || value === undefined) return 'text-gray-400';
  return Number(value) >= 0 ? 'text-success' : 'text-danger';
};

/**
 * Truncate text
 */
export const truncate = (text, length = 100) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};

/**
 * Capitalize first letter
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Calculate portfolio P&L
 */
export const calculatePnL = (currentValue, totalInvested) => {
  if (!totalInvested || totalInvested === 0) return { pnl: 0, pnlPercent: 0 };
  const pnl = currentValue - totalInvested;
  const pnlPercent = ((currentValue - totalInvested) / totalInvested) * 100;
  return { pnl, pnlPercent };
};

/**
 * Format supply number
 */
export const formatSupply = (value, symbol) => {
  if (!value) return '∞';
  return `${formatNumber(value)} ${symbol?.toUpperCase() || ''}`;
};
