import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { RiGroupLine, RiBellLine, RiMessageLine, RiShieldUserLine, RiArrowRightLine } from 'react-icons/ri';
import { adminApi } from '../../services/cryptoApi';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminApi.getStats().then((r) => r.data),
  });

  const { data: system } = useQuery({
    queryKey: ['admin-system'],
    queryFn: () => adminApi.getSystem().then((r) => r.data),
  });

  if (isLoading) {
    return (
      <div className="page-container">
        <div className="skeleton h-8 w-48 mb-6" />
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-28 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const stats = data?.stats || {};
  const recentUsers = data?.recentUsers || [];

  const statCards = [
    { icon: RiGroupLine, label: 'Total Users', value: stats.totalUsers, color: 'text-accent', bg: 'bg-accent/10' },
    { icon: RiGroupLine, label: 'Active Users', value: stats.activeUsers, color: 'text-success', bg: 'bg-success/10' },
    { icon: RiBellLine, label: 'Active Alerts', value: stats.totalAlerts, color: 'text-bitcoin', bg: 'bg-bitcoin/10' },
    { icon: RiMessageLine, label: 'Unread Feedback', value: stats.unreadFeedback, color: 'text-danger', bg: 'bg-danger/10' },
  ];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiShieldUserLine className="text-accent text-3xl" />
          <h1 className="text-3xl font-black text-white">Admin Dashboard</h1>
        </div>
        <p className="text-gray-400">Platform overview and management</p>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-5"
          >
            <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
              <card.icon className={`text-lg ${card.color}`} />
            </div>
            <p className="stat-label">{card.label}</p>
            <p className={`stat-value ${card.color}`}>{card.value ?? '—'}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User growth chart */}
        {system?.userGrowth?.length > 0 && (
          <div className="glass-card p-5">
            <h2 className="text-white font-semibold mb-4">User Growth (30 days)</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={system.userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="_id"
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #2D3F55', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="count" stroke="#14F195" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Recent users */}
        <div className="glass-card overflow-hidden">
          <div className="p-5 border-b border-card-border flex items-center justify-between">
            <h2 className="text-white font-semibold">Recent Users</h2>
            <Link to="/admin/users" className="text-accent text-sm flex items-center gap-1 hover:underline">
              View All <RiArrowRightLine />
            </Link>
          </div>
          <div className="divide-y divide-card-border/50">
            {recentUsers.map((user) => (
              <div key={user._id} className="px-5 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">{user.username[0].toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{user.username}</p>
                  <p className="text-gray-500 text-xs truncate">{user.email}</p>
                </div>
                <div className="text-right">
                  <span className={`badge text-xs ${user.isActive ? 'badge-success' : 'badge-danger'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <p className="text-gray-600 text-xs mt-0.5">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/admin/users', label: 'Manage Users', icon: RiGroupLine, desc: 'View, activate/deactivate users' },
          { to: '/admin/feedback', label: 'View Feedback', icon: RiMessageLine, desc: `${stats.unreadFeedback || 0} unread messages` },
        ].map(({ to, label, icon: Icon, desc }) => (
          <Link key={to} to={to}>
            <div className="glass-card p-5 hover:border-accent/30 transition-all cursor-pointer">
              <Icon className="text-accent text-2xl mb-3" />
              <p className="text-white font-semibold">{label}</p>
              <p className="text-gray-500 text-xs mt-1">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
