import { motion } from 'framer-motion';

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
};

/** Wraps routed page content for subtle enter/exit motion. */
export function PageTransition({ children, className = '' }) {
  return (
    <motion.div {...fade} className={className}>
      {children}
    </motion.div>
  );
}
