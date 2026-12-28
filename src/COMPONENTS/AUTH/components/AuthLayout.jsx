import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Logo from "../../../assets/img/fwan.png";
import Produce from "../../GENERAL-UTILITY/Produce";
import { RevealText } from "../../MOTION/Reveal";

const looks = {
  buyer: ["bg-pink", ["tomato", "carrot", "cabbage"]],
  farmer: ["bg-zest", ["onion", "pumpkin", "pepper"]],
  admin: ["bg-sky", ["potato", "chilli", "apple"]],
};
const places = [
  "bottom-[-5%] left-[8%] w-[62%]",
  "right-[4%] top-[34%] w-[36%]",
  "left-[4%] top-[40%] w-[26%]",
];

/** Colour field with falling produce beside a form, shared by every sign-in and sign-up page. */
const AuthLayout = ({ role = "buyer", message, title, subtitle, children, footer }) => {
  const [ground, kinds] = looks[role];
  return (
    <main className='grid min-h-screen bg-white lg:grid-cols-2 lg:p-4'>
      <aside className={`relative hidden overflow-hidden rounded-[2.5rem] lg:sticky lg:top-4 lg:block lg:h-[calc(100vh-2rem)] ${ground}`}>
        <div className='relative z-10 p-12'>
          <Link to='/' className='inline-block'><img src={Logo} alt='Fwan home' className='h-12 w-auto' /></Link>
          <RevealText as='p' text={message} className='mt-12 max-w-[13ch] font-display text-[44px] font-extrabold leading-[1.06] tracking-tight xl:text-[54px]' />
        </div>
        {kinds.map((kind, index) => (
          <motion.div
            key={kind}
            aria-hidden='true'
            drag
            dragSnapToOrigin
            initial={{ y: "-100vh", rotate: -120 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 11, delay: 0.15 + index * 0.14 }}
            className={`absolute cursor-grab active:cursor-grabbing ${places[index]}`}
          >
            <div className={index ? "animate-float" : ""} style={{ animationDelay: `-${index * 2}s` }}><Produce kind={kind} className='w-full' /></div>
          </motion.div>
        ))}
      </aside>

      <div className='flex flex-col'>
        <div className={`relative flex items-start justify-between overflow-hidden px-5 pb-16 pt-5 sm:px-10 lg:bg-transparent lg:pb-0 ${ground}`}>
          <Link to='/' className='lg:hidden'><img src={Logo} alt='Fwan home' className='h-10 w-auto' /></Link>
          <Link to='/role' className='group relative z-10 inline-flex min-h-11 items-center gap-2 font-semibold'>
            <Icon icon='tabler:arrow-right' width={20} height={20} className='rotate-180 transition-transform duration-300 group-hover:-translate-x-1' />
            Back
          </Link>
          <div aria-hidden='true' className='absolute inset-x-0 -bottom-6 flex justify-center gap-2 lg:hidden'>
            {kinds.map((kind, index) => (
              <motion.div key={kind} initial={{ y: 120, rotate: 60 }} animate={{ y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 160, damping: 12, delay: index * 0.1 }} className='w-20'>
                <Produce kind={kind} className='w-full' />
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          initial='hidden'
          animate='shown'
          transition={{ staggerChildren: 0.08, delayChildren: 0.1 }}
          className='mx-auto my-auto w-full max-w-[460px] px-5 py-9 sm:px-0'
        >
          {[
            <h1 key='title' className='text-[32px] font-extrabold leading-[1.08] lg:text-[42px]'>{title}</h1>,
            <p key='subtitle' className='mt-3 text-lg text-gray-600'>{subtitle}</p>,
            <div key='form' className='mt-8'>{children}</div>,
            footer && <p key='footer' className='mt-8 text-lg'>{footer}</p>,
          ].filter(Boolean).map((part) => (
            <motion.div key={part.key} variants={{ hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              {part}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
};

export default AuthLayout;
