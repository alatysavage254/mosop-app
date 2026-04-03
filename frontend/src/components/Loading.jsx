import { motion } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/50"
        >
          <UtensilsCrossed className="w-8 h-8 text-white" />
        </motion.div>
        <p className="text-dark-300 text-lg">Loading...</p>
      </motion.div>
    </div>
  );
}

export default Loading;
