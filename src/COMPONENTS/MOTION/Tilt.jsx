import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const spring = { stiffness: 220, damping: 18 };

/** Card that leans towards the mouse. Touch screens are left alone. */
const Tilt = ({ max = 7, className, children }) => {
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);
  const reduceMotion = useReducedMotion();

  const lean = (event) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * max * 2);
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * max * 2);
  };
  const settle = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onPointerMove={lean}
      onPointerLeave={settle}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Tilt;
