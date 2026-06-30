import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiArrowLeftLine, RiHome4Line } from 'react-icons/ri';

function NotFound() {
  return (
    <div className="min-h-screen bg-primary-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        {/* 404 */}
        <div className="relative inline-block mb-8">
          <span
            className="text-9xl font-black font-mono"
            style={{
              background: 'linear-gradient(135deg, #14F195, #3B82F6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            404
          </span>
          <div className="absolute inset-0 blur-3xl bg-accent/10 -z-10" />
        </div>

        <h1 className="text-3xl font-black text-white mb-3">Page Not Found</h1>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <div className="flex items-center justify-center gap-4">
          <button onClick={() => window.history.back()} className="btn-secondary gap-2">
            <RiArrowLeftLine />
            Go Back
          </button>
          <Link to="/" className="btn-primary gap-2">
            <RiHome4Line />
            Home
          </Link>
        </div>

        {/* Floating coins */}
        <div className="mt-12 flex items-center justify-center gap-4 opacity-30">
          {['₿', 'Ξ', '◎', '⬡'].map((symbol, i) => (
            <motion.span
              key={symbol}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-4xl font-mono text-gray-500"
            >
              {symbol}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default NotFound;
