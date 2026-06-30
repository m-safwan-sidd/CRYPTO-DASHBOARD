import { motion, AnimatePresence } from 'framer-motion';
import { RiAlertLine, RiCloseLine } from 'react-icons/ri';

function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', variant = 'danger', isLoading = false }) {
  if (!isOpen) return null;

  const variants = {
    danger: { btn: 'btn-danger', icon: '🗑️' },
    warning: { btn: 'bg-warning text-primary-900 btn hover:bg-yellow-400', icon: '⚠️' },
    info: { btn: 'btn-primary', icon: 'ℹ️' },
  };

  const { btn, icon } = variants[variant] || variants.danger;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative glass-card p-6 w-full max-w-sm"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-primary-700 transition-all"
          >
            <RiCloseLine className="text-lg" />
          </button>

          <div className="text-center">
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-400 text-sm mb-6">{message}</p>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="btn-secondary flex-1" disabled={isLoading}>
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className={`${btn} flex-1`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                confirmText
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default ConfirmDialog;
