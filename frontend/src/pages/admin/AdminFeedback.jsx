import { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RiMessageLine } from 'react-icons/ri';
import { adminApi } from '../../services/cryptoApi';
import { toast } from 'react-toastify';
import { formatRelativeTime } from '../../utils/formatters';

const STATUS_COLORS = {
  open: 'badge-danger',
  'in-progress': 'badge-warning',
  resolved: 'badge-success',
  closed: 'bg-primary-700 text-gray-400 border-0',
};

function AdminFeedback() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-feedback', page, statusFilter],
    queryFn: () =>
      adminApi.getFeedback({ page, limit: 20, status: statusFilter || undefined }).then((r) => r.data),
  });

  const updateFeedback = useMutation({
    mutationFn: ({ id, status }) => adminApi.updateFeedback(id, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-feedback'] });
      toast.success('Feedback updated');
    },
  });

  const feedback = data?.feedback || [];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiMessageLine className="text-accent text-3xl" />
          <h1 className="text-3xl font-black text-white">Feedback</h1>
        </div>
        <p className="text-gray-400">{data?.total || 0} total messages</p>
      </motion.div>

      {/* Filter */}
      <div className="flex gap-2 mb-5">
        {['', 'open', 'in-progress', 'resolved', 'closed'].map((status) => (
          <button
            key={status}
            onClick={() => { setStatusFilter(status); setPage(1); }}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${
              statusFilter === status
                ? 'bg-accent text-primary-900'
                : 'bg-primary-800 text-gray-400 hover:text-white border border-card-border'
            }`}
          >
            {status ? status.charAt(0).toUpperCase() + status.slice(1) : 'All'}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton h-28 rounded-2xl" />
            ))
          : feedback.length === 0
          ? (
              <div className="text-center py-12 text-gray-500">No feedback found</div>
            )
          : feedback.map((item, i) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`glass-card p-5 ${!item.isRead ? 'border-accent/30' : ''}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`badge text-xs ${STATUS_COLORS[item.status]}`}>{item.status}</span>
                      <span className="badge bg-primary-700 text-gray-400 border-0 text-xs">{item.category}</span>
                      {!item.isRead && <span className="badge-accent text-xs">New</span>}
                    </div>
                    <h3 className="text-white font-semibold text-sm mb-1">{item.subject}</h3>
                    <p className="text-gray-400 text-sm mb-2 line-clamp-2">{item.message}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{item.name} &lt;{item.email}&gt;</span>
                      <span>•</span>
                      <span>{formatRelativeTime(item.createdAt)}</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <select
                      value={item.status}
                      onChange={(e) => updateFeedback.mutate({ id: item._id, status: e.target.value })}
                      className="input text-xs py-1.5 w-32"
                    >
                      {['open', 'in-progress', 'resolved', 'closed'].map((s) => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            ))}
      </div>

      {data?.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn-secondary py-1.5 px-4 text-sm"
          >
            Previous
          </button>
          <span className="text-gray-400 text-sm">Page {page} of {data.totalPages}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= data?.totalPages}
            className="btn-secondary py-1.5 px-4 text-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default AdminFeedback;
