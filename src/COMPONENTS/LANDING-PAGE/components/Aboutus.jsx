import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Icon } from "@iconify/react";
import market from "../../../assets/img/heroimage.webp";
import { Reveal, RevealText } from "../../MOTION/Reveal";

const AboutUs = () => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clipPath = useTransform(scrollYProgress, [0.05, 0.45], ["inset(14% 16% round 48px)", "inset(0% 0% round 32px)"]);
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <section className='bg-white py-16 lg:py-28'>
      <div className='shell'>
        <motion.div ref={ref} style={reduceMotion ? undefined : { clipPath }} className='h-[300px] overflow-hidden rounded-[2rem] sm:h-[420px] lg:h-[600px]'>
          <motion.img
            src={market}
            alt='Baskets of peppers, tomatoes and beans on a market stall'
            loading='lazy'
            style={reduceMotion ? undefined : { y }}
            className='h-full w-full scale-125 object-cover'
          />
        </motion.div>
        <div className='mt-10 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-16'>
          <RevealText text='Why we started Fwan' className='text-[34px] font-extrabold leading-[1.05] lg:text-[60px]' />
          <Reveal delay={0.15}>
            <p className='text-xl leading-snug lg:text-2xl'>
              For too long, small-scale farmers have struggled to get fair prices
              and reach the right buyers. At the same time, buyers struggle to find
              fresh, affordable produce they can trace back to its source.
            </p>
            <Link to='/aboutus' className='btn-outline group mt-8'>
              Read our story
              <Icon icon='tabler:arrow-right' width={20} height={20} className='transition-transform duration-300 group-hover:translate-x-1' />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
