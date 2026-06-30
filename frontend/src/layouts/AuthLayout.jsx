import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiCoinLine } from 'react-icons/ri';

function AuthLayout() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-primary-900 flex">
      {/* Left panel - branding */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex lg:w-1/2 xl:w-3/5 flex-col justify-between p-12 relative overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl" />
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(20,241,149,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(20,241,149,0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
              <RiCoinLine className="text-accent text-xl" />
            </div>
            <span className="text-xl font-bold gradient-text">CryptoDash</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-black text-white leading-tight mb-6">
            Your{' '}
            <span className="gradient-text">Premium</span>
            <br />
            Crypto Dashboard
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
            Track portfolios, monitor markets in real-time, set price alerts, and stay ahead with the latest crypto intelligence.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Live Price Tracking', icon: '📊' },
              { label: 'Portfolio Analytics', icon: '💼' },
              { label: 'Price Alerts', icon: '🔔' },
              { label: 'Crypto News', icon: '📰' },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-3 bg-primary-800/50 rounded-xl p-3 border border-card-border"
              >
                <span className="text-2xl">{feature.icon}</span>
                <span className="text-gray-300 text-sm font-medium">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-gray-500 text-sm">
          © 2024 CryptoDash. Professional cryptocurrency intelligence.
        </div>
      </motion.div>

      {/* Right panel - form */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
                <RiCoinLine className="text-accent text-xl" />
              </div>
              <span className="text-xl font-bold gradient-text">CryptoDash</span>
            </Link>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
