import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function EmptyState({ icon = '📭', title, description, actionLabel, actionTo, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      {description && <p className="text-gray-400 text-sm max-w-sm mb-6">{description}</p>}
      {actionLabel && (
        actionTo ? (
          <Link to={actionTo} className="btn-primary">
            {actionLabel}
          </Link>
        ) : (
          <button onClick={onAction} className="btn-primary">
            {actionLabel}
          </button>
        )
      )}
    </motion.div>
  );
}

export default EmptyState;
