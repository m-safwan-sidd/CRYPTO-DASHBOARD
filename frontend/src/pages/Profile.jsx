import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { RiUserLine, RiCameraLine, RiMailLine, RiLockLine, RiDeleteBinLine } from 'react-icons/ri';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../services/cryptoApi';
import { toast } from 'react-toastify';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const fileInputRef = useRef(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: { username: user?.username, email: user?.email },
  });

  const { register: registerPwd, handleSubmit: handleSubmitPwd, formState: { errors: pwdErrors }, reset: resetPwd } = useForm();
  const { register: registerDelete, handleSubmit: handleSubmitDelete } = useForm();

  const onUpdateProfile = async (data) => {
    setIsUpdating(true);
    try {
      const { data: res } = await userApi.updateProfile(data);
      updateUser(res.user);
      toast.success('Profile updated!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setIsUpdating(false);
    }
  };

  const onChangePassword = async (data) => {
    setIsChangingPassword(true);
    try {
      await userApi.updatePassword({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password updated!');
      resetPwd();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const { data } = await userApi.uploadAvatar(formData);
      updateUser({ avatar: data.avatar });
      toast.success('Avatar updated!');
    } catch (error) {
      toast.error('Failed to upload avatar');
    }
  };

  const onDeleteAccount = async (data) => {
    setIsDeleting(true);
    try {
      await userApi.deleteAccount({ password: data.deletePassword });
      logout();
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete account');
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  return (
    <div className="page-container max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl font-black text-white">Profile</h1>
        <p className="text-gray-400 mt-1">Manage your account information</p>
      </motion.div>

      {/* Avatar */}
      <div className="glass-card p-6 mb-5">
        <div className="flex items-center gap-5">
          <div className="relative">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.username} className="w-20 h-20 rounded-2xl object-cover" />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center">
                <span className="text-primary-900 text-3xl font-black">
                  {user?.username?.[0]?.toUpperCase()}
                </span>
              </div>
            )}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg bg-primary-700 border border-card-border flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/30 transition-all"
            >
              <RiCameraLine className="text-sm" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user?.username}</h2>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`badge ${user?.role === 'admin' ? 'badge-accent' : 'bg-primary-700 text-gray-400 border-0'}`}>
                {user?.role === 'admin' ? '👑 Admin' : 'Member'}
              </span>
              <span className="text-gray-600 text-xs">
                Joined {new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile form */}
      <div className="glass-card p-6 mb-5">
        <h2 className="text-white font-bold mb-4 flex items-center gap-2">
          <RiUserLine /> Personal Information
        </h2>
        <form onSubmit={handleSubmit(onUpdateProfile)} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Username</label>
            <input
              {...register('username', {
                required: 'Username is required',
                minLength: { value: 3, message: 'Minimum 3 characters' },
              })}
              className="input"
              placeholder="Username"
            />
            {errors.username && <p className="text-danger text-xs mt-1">{errors.username.message}</p>}
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Email</label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
              })}
              type="email"
              className="input"
              placeholder="Email address"
            />
            {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
          </div>
          <button type="submit" disabled={isUpdating} className="btn-primary">
            {isUpdating ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="glass-card p-6 mb-5">
        <h2 className="text-white font-bold mb-4 flex items-center gap-2">
          <RiLockLine /> Change Password
        </h2>
        <form onSubmit={handleSubmitPwd(onChangePassword)} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Current Password</label>
            <input
              {...registerPwd('currentPassword', { required: 'Current password required' })}
              type="password"
              className="input"
              placeholder="Enter current password"
            />
            {pwdErrors.currentPassword && <p className="text-danger text-xs mt-1">{pwdErrors.currentPassword.message}</p>}
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">New Password</label>
            <input
              {...registerPwd('newPassword', {
                required: 'New password required',
                minLength: { value: 8, message: 'Minimum 8 characters' },
              })}
              type="password"
              className="input"
              placeholder="Enter new password"
            />
            {pwdErrors.newPassword && <p className="text-danger text-xs mt-1">{pwdErrors.newPassword.message}</p>}
          </div>
          <button type="submit" disabled={isChangingPassword} className="btn-secondary">
            {isChangingPassword ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Danger zone */}
      <div className="glass-card p-6 border border-danger/20">
        <h2 className="text-danger font-bold mb-2 flex items-center gap-2">
          <RiDeleteBinLine /> Danger Zone
        </h2>
        <p className="text-gray-400 text-sm mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button
          onClick={() => setShowDeleteDialog(true)}
          className="btn-danger"
        >
          Delete Account
        </button>
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={() => {}}
        title="Delete Account"
        message="This will permanently delete your account, portfolio, and watchlist. This cannot be undone."
        confirmText="Delete Forever"
        isLoading={isDeleting}
      />
    </div>
  );
}

export default Profile;
