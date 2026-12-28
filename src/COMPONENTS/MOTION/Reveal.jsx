import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/** Rises into place the first time it scrolls into view. */
export const Reveal = ({ as = "div", delay = 0, y = 40, className, children, ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/** Heading whose words slide up from behind a line, one after another. */
export const RevealText = ({ as: Tag = "h2", text, delay = 0, className }) => (
  <Tag className={className}>
    <span className='sr-only'>{text}</span>
    <motion.span
      aria-hidden='true'
      initial='hidden'
      whileInView='shown'
      viewport={{ once: true, margin: "0px 0px -40px" }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
    >
      {text.split(" ").map((word, index) => (
        <span key={index}>
          <span className='-my-[0.15em] inline-block overflow-hidden py-[0.15em] align-bottom'>
            <motion.span
              className='inline-block'
              variants={{ hidden: { y: "115%", rotate: 6 }, shown: { y: 0, rotate: 0 } }}
              transition={{ duration: 0.8, ease }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </motion.span>
  </Tag>
);
