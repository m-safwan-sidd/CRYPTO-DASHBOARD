import { motion } from 'framer-motion';
import { RiCoinLine } from 'react-icons/ri';

function LoadingSpinner({ fullScreen = false, size = 'md', text = '' }) {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
  };

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizes[size]} border-accent/20 border-t-accent rounded-full animate-spin`} />
      {text && <p className="text-gray-400 text-sm">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-primary-900/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-blue-500/20 border border-accent/20 flex items-center justify-center">
            <RiCoinLine className="text-accent text-2xl animate-pulse" />
          </div>
          <div className="w-8 h-8 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading CryptoDash...</p>
        </motion.div>
      </div>
    );
  }

  return spinner;
}

export default LoadingSpinner;
