import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  RiEyeLine, RiEyeOffLine, RiMailLine, RiLockLine,
  RiUserLine, RiShieldCheckLine,
} from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';

function PasswordStrength({ password }) {
  const checks = [
    { label: 'At least 8 characters', test: (p) => p.length >= 8 },
    { label: 'Contains uppercase', test: (p) => /[A-Z]/.test(p) },
    { label: 'Contains number', test: (p) => /\d/.test(p) },
    { label: 'Contains special char', test: (p) => /[^a-zA-Z0-9]/.test(p) },
  ];

  const strength = checks.filter((c) => c.test(password || '')).length;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', 'text-danger', 'text-warning', 'text-bitcoin', 'text-success'][strength];
  const barWidth = `${(strength / 4) * 100}%`;
  const barColor = ['', '#EA3943', '#F3A92F', '#F7931A', '#14F195'][strength];

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-gray-500 text-xs">Password strength</span>
        <span className={`text-xs font-medium ${strengthColor}`}>{strengthLabel}</span>
      </div>
      <div className="h-1 bg-primary-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: barWidth, backgroundColor: barColor }}
        />
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-1">
        {checks.map((check) => (
          <li key={check.label} className={`text-xs flex items-center gap-1 ${check.test(password) ? 'text-success' : 'text-gray-600'}`}>
            {check.test(password) ? '✓' : '○'} {check.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password', '');

  const onSubmit = async (data) => {
    setIsLoading(true);
    const result = await registerUser({
      username: data.username,
      email: data.email,
      password: data.password,
    });
    setIsLoading(false);
    if (result.success) {
      navigate('/');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white mb-2">Create account</h2>
        <p className="text-gray-400">Join CryptoDash and start tracking your portfolio</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Username */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Username</label>
          <div className="relative">
            <RiUserLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              {...register('username', {
                required: 'Username is required',
                minLength: { value: 3, message: 'Must be at least 3 characters' },
                maxLength: { value: 30, message: 'Must be 30 characters or less' },
                pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, underscores' },
              })}
              type="text"
              placeholder="Choose a username"
              className="input pl-10"
              autoComplete="username"
            />
          </div>
          {errors.username && <p className="text-danger text-xs mt-1">{errors.username.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Email address</label>
          <div className="relative">
            <RiMailLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
              })}
              type="email"
              placeholder="you@example.com"
              className="input pl-10"
              autoComplete="email"
            />
          </div>
          {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Password</label>
          <div className="relative">
            <RiLockLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Must be at least 8 characters' },
              })}
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              className="input pl-10 pr-10"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
            </button>
          </div>
          {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
          <PasswordStrength password={password} />
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Confirm password</label>
          <div className="relative">
            <RiShieldCheckLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (v) => v === password || 'Passwords do not match',
              })}
              type="password"
              placeholder="Confirm your password"
              className="input pl-10"
              autoComplete="new-password"
            />
          </div>
          {errors.confirmPassword && <p className="text-danger text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3">
          <input
            {...register('terms', { required: 'You must accept the terms' })}
            type="checkbox"
            id="terms"
            className="mt-0.5 accent-accent"
          />
          <label htmlFor="terms" className="text-gray-400 text-sm">
            I agree to the{' '}
            <Link to="#" className="text-accent hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link to="#" className="text-accent hover:underline">Privacy Policy</Link>
          </label>
        </div>
        {errors.terms && <p className="text-danger text-xs">{errors.terms.message}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-3 text-base gap-2"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-primary-900/30 border-t-primary-900 rounded-full animate-spin" />
          ) : null}
          {isLoading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 text-center text-gray-400 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-accent hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </motion.div>
  );
}

export default Register;
