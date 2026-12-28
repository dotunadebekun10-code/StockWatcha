/**
 * Shared StockWatcha Framer Motion presets.
 * Quick start with a soft settle, close to Apple's default spring.
 */
export const SPRING = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
  mass: 0.8,
};

export const cardEntrance = (index = 0) => ({
  initial: { opacity: 0, y: 14, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  whileTap: { scale: 0.97 },
  transition: { ...SPRING, delay: Math.min(index, 6) * 0.035 },
});
