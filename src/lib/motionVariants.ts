export const cardVariants = {
    offscreen: { opacity: 0, y: 12, scale: 0.995 },
    onscreen: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }
    },
    hover: {
      scale: 1.02,
      y: -6,
      transition: { duration: 0.14 }
    },
  };
  
  export const imageVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.06, transition: { duration: 0.35 } }
  };
  