import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useCoinChart } from '../../hooks/useCrypto';
import { formatPrice, formatDate } from '../../utils/formatters';
import { ChartSkeleton } from '../ui/Skeleton';
import { useCurrency } from '../../context/CurrencyContext';

const TIME_PERIODS = [
  { label: '1D', days: '1' },
  { label: '7D', days: '7' },
  { label: '1M', days: '30' },
  { label: '3M', days: '90' },
  { label: '1Y', days: '365' },
  { label: 'All', days: 'max' },
];

const CustomTooltip = ({ active, payload, label, symbol }) => {
  if (!active || !payload?.length) return null;

  const value = payload[0]?.value;
  const date = new Date(label);

  return (
    <div className="glass-card p-3 border border-accent/20 shadow-glow min-w-40">
      <p className="text-gray-400 text-xs mb-1">
        {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
      </p>
      <p className="text-white font-semibold font-mono">
        {formatPrice(value)}
      </p>
    </div>
  );
};

function PriceChart({ coinId, isPositive = true }) {
  const [activePeriod, setActivePeriod] = useState('7');
  const { currency } = useCurrency();

  const { data, isLoading, error } = useCoinChart(
    coinId,
    { currency: currency.toLowerCase(), days: activePeriod },
  );

  const chartColor = isPositive ? '#14F195' : '#EA3943';
  const chartGradient = isPositive ? ['rgba(20,241,149,0.15)', 'rgba(20,241,149,0)'] : ['rgba(234,57,67,0.15)', 'rgba(234,57,67,0)'];

  const chartData = data?.prices?.map(([timestamp, price]) => ({
    time: timestamp,
    price,
  })) || [];

  return (
    <div className="glass-card p-5">
      {/* Period selector */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-semibold">Price Chart</h3>
        <div className="flex items-center gap-1 bg-primary-800 rounded-xl p-1">
          {TIME_PERIODS.map((period) => (
            <button
              key={period.days}
              onClick={() => setActivePeriod(period.days)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activePeriod === period.days
                  ? 'bg-accent text-primary-900 shadow-glow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <ChartSkeleton height="h-64" />
      ) : error ? (
        <div className="h-64 flex items-center justify-center text-gray-500 text-sm">
          Failed to load chart data
        </div>
      ) : chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id={`chartGrad-${coinId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColor} stopOpacity={0.15} />
                <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="time"
              tickFormatter={(v) => {
                const d = new Date(v);
                if (activePeriod === '1') return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                if (activePeriod === '7') return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
              }}
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={['auto', 'auto']}
              tickFormatter={(v) => formatPrice(v).replace('$', '$')}
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={chartColor}
              strokeWidth={2}
              fill={`url(#chartGrad-${coinId})`}
              dot={false}
              activeDot={{ r: 4, fill: chartColor, stroke: 'white', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-64 flex items-center justify-center text-gray-500 text-sm">
          No chart data available
        </div>
      )}
    </div>
  );
}

export default PriceChart;
