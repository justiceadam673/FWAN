import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Produce from "../../GENERAL-UTILITY/Produce";

// Small looping pictures of each step. Prices and names in them are examples.
const pop = (delay) => ({
  initial: { opacity: 0, scale: 0.6, y: 24 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { type: "spring", stiffness: 240, damping: 17, delay },
});

const Bubble = ({ mine, delay, children }) => (
  <motion.p
    {...pop(delay)}
    className={`w-fit rounded-3xl px-5 py-3 text-lg font-semibold ${mine ? "self-end rounded-br-md bg-deep text-white" : "rounded-bl-md bg-white"}`}
  >
    {children}
  </motion.p>
);

export const SearchScene = () => (
  <div className='flex h-full flex-col items-center justify-center gap-6'>
    <motion.div {...pop(0.1)} className='flex h-14 w-full max-w-[300px] items-center gap-3 rounded-full bg-white px-5 text-lg font-medium'>
      <Icon icon='lucide:search' width={22} height={22} />
      <span>Onions in Jos</span>
      <span className='-ml-2 h-6 w-0.5 animate-pulse bg-ink' />
    </motion.div>
    <div className='flex gap-3'>
      {["onion", "tomato", "carrot"].map((kind, index) => (
        <motion.div key={kind} {...pop(0.35 + index * 0.12)} className={`h-22 w-22 rounded-3xl p-3.5 sm:h-24 sm:w-24 ${index ? "bg-white/45" : "bg-white"}`}>
          <Produce kind={kind} className={`h-full w-full ${index ? "opacity-50" : "animate-float"}`} />
        </motion.div>
      ))}
    </div>
  </div>
);

export const OfferScene = ({ counter = "I can do ₦14,500" }) => (
  <div className='mx-auto flex h-full max-w-[340px] flex-col justify-center gap-3'>
    <Bubble mine delay={0.15}>5 baskets at ₦14,000?</Bubble>
    <Bubble delay={0.75}>{counter}</Bubble>
    <Bubble mine delay={1.35}>
      <span className='flex items-center gap-2'>Deal <Icon icon='mdi:handshake' width={24} height={24} className='text-zest' /></span>
    </Bubble>
  </div>
);

export const PayScene = () => (
  <div className='flex h-full items-center justify-center'>
    <motion.div {...pop(0.1)} className='relative w-[270px] rounded-3xl bg-deep p-6 text-white'>
      <div className='h-8 w-11 rounded-lg bg-sun' />
      <p className='mt-9 text-base text-white/75'>Your order</p>
      <p className='font-display text-3xl font-bold'>₦72,500</p>
      <motion.span {...pop(0.7)} className='absolute -bottom-5 -right-5 flex h-18 w-18 items-center justify-center rounded-full bg-zest text-ink'>
        <svg viewBox='0 0 24 24' width='38' height='38' fill='none' stroke='currentColor' strokeWidth='3' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
          <motion.path d='M5 12.5l4.5 4.5L19 7.5' initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1 }} />
        </svg>
      </motion.span>
    </motion.div>
  </div>
);

export const Truck = ({ className = "" }) => (
  <svg viewBox='0 0 240 130' className={className} aria-hidden='true'>
    <g className='animate-drive'>
      <rect x='6' y='18' width='142' height='82' rx='12' fill='#fff' />
      <path d='M148 42H190C198 42 203 46 207 53L224 80V100H148Z' fill='#ff5a36' />
      <path d='M162 54H186C190 54 193 56 195 59L206 78H162Z' fill='#2a0f33' />
      <rect x='216' y='84' width='10' height='9' rx='3' fill='#ffc83a' />
    </g>
    {[48, 182].map((x) => (
      <g key={x}>
        <circle cx={x} cy='104' r='20' fill='#2a0f33' />
        <circle cx={x} cy='104' r='8' fill='#fff' />
      </g>
    ))}
  </svg>
);

export const TruckScene = () => (
  <motion.div initial='away' whileInView='here' viewport={{ once: true, amount: 0.3 }} className='relative flex h-full flex-col justify-end overflow-hidden pb-8'>
    <motion.div
      variants={{ away: { x: "-110%" }, here: { x: "12%" } }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      className='relative w-[78%] max-w-[300px]'
    >
      <Truck className='w-full' />
      <Produce kind='tomato' className='absolute left-[8%] top-[22%] w-[23%]' />
      <Produce kind='cabbage' className='absolute left-[32%] top-[22%] w-[23%]' />
    </motion.div>
    <div className='h-2 overflow-hidden rounded-full bg-ink'>
      <div className='h-full w-[200%] animate-[marquee_6s_linear_infinite] bg-[repeating-linear-gradient(90deg,#fff_0_24px,transparent_24px_60px)] opacity-60' />
    </div>
  </motion.div>
);

export const PhotoScene = () => (
  <div className='flex h-full items-center justify-center'>
    <motion.div {...pop(0.1)} className='relative rounded-[2rem] bg-white p-3 pb-14'>
      <div className='h-44 w-52 rounded-3xl bg-sky p-5'>
        <Produce kind='pepper' name='green' className='h-full w-full animate-float' />
      </div>
      <span className='absolute bottom-3 left-1/2 h-9 w-9 -translate-x-1/2 rounded-full border-4 border-ink bg-tomato' />
    </motion.div>
  </div>
);

export const EarningsScene = () => (
  <div className='flex h-full items-end justify-center gap-3 pb-6'>
    {[34, 52, 44, 70, 94].map((height, index) => (
      <motion.div
        key={height}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 150, damping: 14, delay: 0.1 + index * 0.1 }}
        style={{ height: `${height}%` }}
        className={`w-12 origin-bottom rounded-t-2xl ${index === 4 ? "bg-tomato" : "bg-deep"}`}
      />
    ))}
  </div>
);
