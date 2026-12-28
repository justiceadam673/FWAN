import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Icon } from "@iconify/react";
import Produce from "../../GENERAL-UTILITY/Produce";
import { produceGround } from "../../../services/produceKind";

const crops = [
  ["tomato", "tomatoes"],
  ["pepper", "peppers"],
  ["onion", "onions"],
  ["carrot", "carrots"],
  ["cabbage", "cabbages"],
  ["strawberry", "strawberries"],
];
const seconds = 3.6;
const ease = [0.22, 1, 0.36, 1];

// Small produce drifting around the big one: position, size, and how far it follows the mouse.
const drifters = [
  { left: "-4%", top: "10%", size: "24%", pull: 34, delay: "0s" },
  { left: "82%", top: "2%", size: "20%", pull: -26, delay: "-2s" },
  { left: "84%", top: "66%", size: "26%", pull: 44, delay: "-4s" },
  { left: "-2%", top: "74%", size: "19%", pull: -38, delay: "-3s" },
];

const Drifter = ({ kind, place, x, y }) => {
  const moveX = useTransform(x, (value) => value * place.pull);
  const moveY = useTransform(y, (value) => value * place.pull);
  return (
    <motion.div style={{ x: moveX, y: moveY, left: place.left, top: place.top, width: place.size }} className='absolute'>
      <div className='animate-float' style={{ animationDelay: place.delay }}>
        <AnimatePresence mode='popLayout' initial={false}>
          <motion.div
            key={kind}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
          >
            <Produce kind={kind} />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const HeroSection = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const stopped = paused || reduceMotion;
  const [kind, word] = crops[active];

  const pointerX = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const { scrollY } = useScroll();
  const sink = useTransform(scrollY, [0, 800], [0, 160]);
  const turn = useTransform(scrollY, [0, 800], [0, 30]);

  useEffect(() => {
    if (stopped) return undefined;
    const timer = setTimeout(() => setActive((index) => (index + 1) % crops.length), seconds * 1000);
    return () => clearTimeout(timer);
  }, [active, stopped]);

  const follow = (event) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  };

  const search = (event) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/collections?q=${encodeURIComponent(term)}` : "/collections");
  };

  return (
    <section onPointerMove={follow} className='relative isolate overflow-hidden' style={{ background: produceGround[crops[0][0]] }}>
      {/* The new ground spreads out from behind the produce. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={kind}
          aria-hidden='true'
          className='absolute inset-0 -z-10 [--from:50%_70%] lg:[--from:74%_52%]'
          style={{ background: produceGround[kind] }}
          initial={reduceMotion ? { opacity: 0 } : { clipPath: "circle(0% at var(--from))" }}
          animate={reduceMotion ? { opacity: 1 } : { clipPath: "circle(150% at var(--from))" }}
          exit={{ opacity: 1, transition: { duration: 1.1 } }}
          transition={{ duration: 1.1, ease }}
        />
      </AnimatePresence>

      <div className='shell grid grid-cols-[minmax(0,1fr)] pb-6 pt-28 lg:min-h-[min(100svh,900px)] lg:grid-cols-[1.12fr_1fr] lg:items-center lg:gap-6 lg:pb-10 lg:pt-32'>
        <div className='min-w-0'>
          <h1 className='text-[clamp(1.8rem,9.5vw,3.4rem)] font-extrabold leading-[1.04] lg:text-[clamp(2.9rem,4.7vw,4.7rem)]'>
            <span className='sr-only'>Fresh produce, straight from the farm</span>
            <span aria-hidden='true'>
              <motion.span initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className='block'>
                Fresh
              </motion.span>
              <span className='relative -my-[0.12em] block h-[1.36em] overflow-hidden py-[0.12em]'>
                <AnimatePresence mode='popLayout' initial={false}>
                  <motion.span
                    key={word}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    transition={{ duration: 0.7, ease }}
                    className='block whitespace-nowrap'
                  >
                    {word}
                  </motion.span>
                </AnimatePresence>
              </span>
              <motion.span initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease }} className='block'>
                straight from the farm
              </motion.span>
            </span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.24, ease }}>
            <p className='mt-5 max-w-[44ch] text-lg leading-snug lg:mt-7 lg:text-xl'>
              Buy from the people who grow it and name your price, or list your
              harvest and let buyers come to you.
            </p>
            <form onSubmit={search} role='search' className='mt-6 flex max-w-[560px] rounded-full bg-white p-1.5 shadow-xl transition-shadow focus-within:shadow-2xl lg:mt-8'>
              <label className='flex min-w-0 flex-1 items-center gap-3 pl-5'>
                <Icon icon='lucide:search' width={22} height={22} className='shrink-0' />
                <span className='sr-only'>Search produce, farmer or place</span>
                <input
                  type='search'
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder='Try tomatoes, or Jos'
                  className='h-13 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-gray-500'
                />
              </label>
              <button type='submit' className='btn-primary min-h-13 sm:px-8'>Search</button>
            </form>
          </motion.div>
        </div>

        <motion.div style={{ y: reduceMotion ? 0 : sink }} className='relative mx-auto mt-8 aspect-square w-[min(74vw,340px)] lg:mt-0 lg:w-[min(100%,540px)]'>
          {drifters.map((place, index) => (
            <Drifter key={place.left} kind={crops[(active + index + 1) % crops.length][0]} place={place} x={pointerX} y={pointerY} />
          ))}
          <AnimatePresence initial={false}>
            <motion.div
              key={kind}
              drag={!reduceMotion}
              dragSnapToOrigin
              dragElastic={0.5}
              whileDrag={{ scale: 1.08, rotate: 12 }}
              initial={{ y: "-70%", scale: 0.4, rotate: -50, opacity: 0 }}
              animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
              exit={{ y: "60%", scale: 0.3, rotate: 60, opacity: 0, transition: { duration: 0.35 } }}
              transition={{ type: "spring", stiffness: 130, damping: 13 }}
              className='absolute inset-[9%] cursor-grab touch-pan-y active:cursor-grabbing'
            >
              <motion.div style={{ rotate: reduceMotion ? 0 : turn }}>
                <Produce kind={kind} className='w-full' />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className='mt-8 flex items-center justify-between gap-1 lg:col-span-2 lg:mt-4 lg:justify-start lg:gap-3'>
          {crops.map(([name, label], index) => (
            <button
              key={name}
              type='button'
              aria-label={`Show ${label}`}
              aria-pressed={index === active}
              onClick={() => { setActive(index); setPaused(true); }}
              className={`relative flex h-12 w-12 items-center justify-center rounded-full p-2 transition duration-300 hover:-translate-y-1 lg:h-16 lg:w-16 lg:p-3 ${index === active ? "bg-white" : "bg-white/35 hover:bg-white/70"}`}
            >
              <Produce kind={name} className='h-full w-full' />
              {index === active && !stopped && (
                <svg viewBox='0 0 40 40' aria-hidden='true' className='absolute inset-0 -rotate-90'>
                  <motion.circle
                    key={active}
                    cx='20' cy='20' r='18.5' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round'
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: seconds, ease: "linear" }}
                  />
                </svg>
              )}
            </button>
          ))}
          {!reduceMotion && (
            <button
              type='button'
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
              className='flex h-12 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/50 lg:w-12'
            >
              <svg viewBox='0 0 24 24' width='20' height='20' fill='currentColor' aria-hidden='true'>
                {paused ? <path d='M7 4.5v15l13-7.5z' /> : <path d='M6 4h4v16H6zM14 4h4v16h-4z' />}
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
