import { useFearAndGreed } from '../../hooks/useCrypto';
import { motion } from 'framer-motion';

const COLORS = {
  'Extreme Fear': '#EA3943',
  'Fear': '#F97316',
  'Neutral': '#F3A92F',
  'Greed': '#14F195',
  'Extreme Greed': '#16C784',
};

function FearGreedWidget() {
  const { data, isLoading } = useFearAndGreed();
  const current = data?.data?.[0];

  if (isLoading) {
    return (
      <div className="glass-card p-5">
        <div className="skeleton h-4 w-32 mb-4" />
        <div className="skeleton h-24 rounded-xl" />
      </div>
    );
  }

  if (!current) return null;

  const value = parseInt(current.value);
  const classification = current.value_classification;
  const color = COLORS[classification] || '#F3A92F';

  // Gauge angle: 0 = extreme fear (left), 180 = extreme greed (right)
  const angle = (value / 100) * 180 - 90;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-sm">Fear & Greed Index</h3>
        <span className="text-gray-500 text-xs">Today</span>
      </div>

      <div className="flex flex-col items-center">
        {/* Gauge */}
        <div className="relative w-36 h-18 overflow-hidden mb-2">
          <svg viewBox="0 0 200 110" className="w-full">
            {/* Background arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#1E293B"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Colored arc segments */}
            {[
              { start: 0, end: 36, color: '#EA3943' },
              { start: 36, end: 72, color: '#F97316' },
              { start: 72, end: 108, color: '#F3A92F' },
              { start: 108, end: 144, color: '#22C55E' },
              { start: 144, end: 180, color: '#14F195' },
            ].map(({ start, end, color: segColor }, i) => {
              const startAngle = ((start / 180) * Math.PI);
              const endAngle = ((end / 180) * Math.PI);
              const r = 80;
              const cx = 100;
              const cy = 100;
              const x1 = cx + r * Math.cos(Math.PI - startAngle);
              const y1 = cy - r * Math.sin(Math.PI - startAngle);
              const x2 = cx + r * Math.cos(Math.PI - endAngle);
              const y2 = cy - r * Math.sin(Math.PI - endAngle);

              return (
                <path
                  key={i}
                  d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                  fill="none"
                  stroke={segColor}
                  strokeWidth="10"
                  strokeLinecap="butt"
                  opacity={value >= start && value < end + 1 ? 1 : 0.3}
                />
              );
            })}

            {/* Needle */}
            <motion.line
              x1="100"
              y1="100"
              x2={100 + 60 * Math.cos(Math.PI - (value / 100) * Math.PI)}
              y2={100 - 60 * Math.sin((value / 100) * Math.PI)}
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            />
            <circle cx="100" cy="100" r="4" fill="white" />

            {/* Labels */}
            <text x="15" y="115" fill="#EA3943" fontSize="8" textAnchor="middle">Fear</text>
            <text x="185" y="115" fill="#14F195" fontSize="8" textAnchor="middle">Greed</text>
          </svg>
        </div>

        {/* Value */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="text-4xl font-black font-mono"
            style={{ color }}
          >
            {value}
          </motion.div>
          <p className="font-semibold text-sm mt-0.5" style={{ color }}>
            {classification}
          </p>
        </div>

        {/* Historical */}
        {data?.data?.length > 1 && (
          <div className="mt-4 grid grid-cols-3 gap-2 w-full">
            {[
              { label: 'Yesterday', value: data.data[1]?.value, classification: data.data[1]?.value_classification },
              { label: 'Last Week', value: data.data[7]?.value, classification: data.data[7]?.value_classification },
              { label: 'Last Month', value: data.data[30]?.value, classification: data.data[30]?.value_classification },
            ].filter(d => d.value).map((item) => (
              <div key={item.label} className="bg-primary-800 rounded-lg p-2 text-center">
                <p className="text-gray-500 text-xs">{item.label}</p>
                <p className="text-white font-bold font-mono text-sm">{item.value}</p>
                <p className="text-xs" style={{ color: COLORS[item.classification] || '#F3A92F' }}>
                  {item.classification}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FearGreedWidget;
