import { ResponsiveContainer, LineChart, Line } from 'recharts';

function SparklineChart({ data = [], color = '#14F195', height = 50 }) {
  if (!data || data.length < 2) {
    return <div className="h-12 flex items-center justify-center text-gray-600 text-xs">No data</div>;
  }

  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default SparklineChart;
