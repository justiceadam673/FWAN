import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const format = (value) => Math.round(value).toLocaleString("en-NG");

/** Number that counts up to `value`, from wherever it was before. */
const CountUp = ({ value, prefix = "" }) => {
  const ref = useRef(null);
  const shown = useRef(0);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const write = (current) => {
      shown.current = current;
      if (ref.current) ref.current.textContent = prefix + format(current);
    };
    if (reduceMotion) {
      write(value);
      return undefined;
    }
    if (!inView) return undefined;
    const controls = animate(shown.current, value, { duration: 1.2, ease: [0.22, 1, 0.36, 1], onUpdate: write });
    return () => controls.stop();
  }, [value, prefix, inView, reduceMotion]);

  return (
    <>
      <span ref={ref} aria-hidden='true'>{prefix}0</span>
      <span className='sr-only'>{prefix}{format(value)}</span>
    </>
  );
};

export default CountUp;
