import { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RiGroupLine, RiShieldUserLine, RiToggleLine } from 'react-icons/ri';
import { adminApi } from '../../services/cryptoApi';
import { toast } from 'react-toastify';
import { TableRowSkeleton } from '../../components/ui/Skeleton';

function AdminUsers() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page],
    queryFn: () => adminApi.getUsers({ page, limit: 20 }).then((r) => r.data),
  });

  const toggleUser = useMutation({
    mutationFn: (id) => adminApi.toggleUser(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-users'] });
      toast.success('User status updated');
    },
  });

  const users = data?.users || [];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiGroupLine className="text-accent text-3xl" />
          <h1 className="text-3xl font-black text-white">Users</h1>
        </div>
        <p className="text-gray-400">
          {data?.total ? `${data.total} total users` : 'Manage platform users'}
        </p>
      </motion.div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="crypto-table">
            <thead>
              <tr>
                <th>User</th>
                <th className="hidden sm:table-cell">Role</th>
                <th>Status</th>
                <th className="hidden md:table-cell">Joined</th>
                <th className="hidden lg:table-cell">Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 10 }).map((_, i) => <TableRowSkeleton key={i} cols={6} />)
                : users.map((user, i) => (
                    <motion.tr
                      key={user._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                      className="border-b border-card-border/50 hover:bg-primary-800/40"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">
                              {user.username[0].toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{user.username}</p>
                            <p className="text-gray-500 text-xs">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden sm:table-cell">
                        <span className={`badge ${user.role === 'admin' ? 'badge-accent' : 'bg-primary-700 text-gray-400 border-0'}`}>
                          {user.role === 'admin' ? '👑 Admin' : 'User'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`badge ${user.isActive ? 'badge-success' : 'badge-danger'}`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-4 px-4 hidden md:table-cell">
                        <span className="text-gray-400 text-sm">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="py-4 px-4 hidden lg:table-cell">
                        <span className="text-gray-400 text-sm">
                          {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {user.role !== 'admin' && (
                          <button
                            onClick={() => toggleUser.mutate(user._id)}
                            disabled={toggleUser.isPending}
                            className={`btn text-xs py-1 px-2 gap-1 ${
                              user.isActive ? 'btn-danger' : 'btn-primary'
                            }`}
                          >
                            <RiToggleLine />
                            {user.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data?.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-card-border">
            <span className="text-gray-500 text-sm">
              Page {page} of {data.totalPages}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary py-1.5 px-3 text-sm"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= data?.totalPages}
                className="btn-secondary py-1.5 px-3 text-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminUsers;
