import { RiArrowUpSLine, RiArrowDownSLine } from 'react-icons/ri';
import { formatPercent } from '../../utils/formatters';

function PriceChange({ value, showIcon = true, className = '', size = 'sm' }) {
  if (value === null || value === undefined) {
    return <span className="text-gray-500 text-sm">N/A</span>;
  }

  const isPositive = Number(value) >= 0;
  const textColor = isPositive ? 'text-success' : 'text-danger';
  const bgColor = isPositive ? 'bg-success/10' : 'bg-danger/10';
  const Icon = isPositive ? RiArrowUpSLine : RiArrowDownSLine;

  const sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <span
      className={`inline-flex items-center gap-0.5 font-medium font-mono ${textColor} ${sizes[size]} ${className}`}
    >
      {showIcon && <Icon className="text-base flex-shrink-0" />}
      {formatPercent(value)}
    </span>
  );
}

export function PriceChangeBadge({ value }) {
  const isPositive = Number(value) >= 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg text-xs font-medium font-mono ${
        isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
      }`}
    >
      {isPositive ? '+' : ''}{Number(value).toFixed(2)}%
    </span>
  );
}

export default PriceChange;
