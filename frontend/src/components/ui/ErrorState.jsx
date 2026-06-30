import { motion } from 'framer-motion';
import { RiRefreshLine } from 'react-icons/ri';

function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <div className="text-5xl mb-4">😞</div>
      <h3 className="text-lg font-bold text-white mb-2">Oops!</h3>
      <p className="text-gray-400 text-sm mb-6 max-w-xs">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary gap-2">
          <RiRefreshLine />
          Try Again
        </button>
      )}
    </motion.div>
  );
}

export default ErrorState;
