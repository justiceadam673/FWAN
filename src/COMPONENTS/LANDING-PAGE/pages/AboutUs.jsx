import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import store from "../../../assets/img/about.webp";
import Produce from "../../GENERAL-UTILITY/Produce";
import { Reveal, RevealText } from "../../MOTION/Reveal";

const goals = [
  ["Empower farmers", "We ensure fairer pay, reduce post-harvest loss, and support farmers with logistics, training, and access to wider markets.", "sprout", "bg-pink"],
  ["Enhance access for buyers", "Buyers receive fresh, verified produce with full tracking and delivery options, from warehouse pickup to doorstep drop-offs.", "apple", "bg-zest"],
  ["Reduce waste, promote fair trade", "Our cold-chain storage and smart crates keep produce fresh, while verified quality ensures every product has a buyer.", "cabbage", "bg-sun"],
  ["Strengthen local economies", "We foster direct, traceable connections between food growers and food users, building stronger, healthier communities.", "carrot", "bg-sky"],
];

const reasons = [
  "Transparent pricing, with no hidden charges",
  "Real-time logistics tracking via smart crates",
  "Centralized quality verification for buyer assurance",
  "A clean, mobile-first interface built for rural use",
  "Cold storage, secure handling, and scalable logistics",
];

const heading = "text-[34px] font-extrabold leading-[1.05] lg:text-[60px]";

const AboutUs = () => (
  <>
    <section className='relative overflow-hidden bg-zest'>
      <div className='shell pb-40 pt-32 lg:pb-28 lg:pt-44'>
        <RevealText as='h1' text='A fairer way to move food from farm to fork' className='max-w-[13ch] text-[clamp(2.1rem,9.6vw,3.2rem)] font-extrabold leading-[1.04] lg:text-[76px]' />
      </div>
      <motion.div
        aria-hidden='true'
        initial={{ x: "60vw", rotate: 320 }}
        animate={{ x: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 45, damping: 12, delay: 0.2 }}
        className='absolute -bottom-6 right-[4%] w-[34vw] max-w-[380px]'
      >
        <Produce kind='tomato' className='w-full' />
      </motion.div>
    </section>

    <section className='bg-white'>
      <div className='shell py-16 lg:py-28'>
        <div className='grid gap-6 lg:grid-cols-2 lg:gap-16'>
          <Reveal>
            <p className='text-2xl font-semibold leading-snug lg:text-[34px]'>
              Smallholder farmers are often underpaid and under-supported, while buyers
              struggle to get fresh, traceable produce directly from the source.
            </p>
          </Reveal>
          <Reveal delay={0.12} className='space-y-5 text-lg leading-relaxed text-gray-700'>
            <p>Fwan bridges this gap with smart logistics, central hubs, and quality verification.</p>
            <p>
              Farmers list their produce, deliver it to our Central Hubs, and receive
              payment once quality checks are completed. Buyers, whether individuals,
              restaurants, markets, or retailers, order and pay through our platform,
              confident that what they receive has been properly stored, verified,
              and tracked.
            </p>
          </Reveal>
        </div>
        <motion.div initial='small' whileInView='full' viewport={{ once: true, amount: 0.3 }} className='mt-12 h-[260px] sm:h-[400px] lg:mt-20 lg:h-[560px]'>
          <motion.img
            variants={{ small: { clipPath: "inset(30% 24% round 40px)" }, full: { clipPath: "inset(0% 0% round 32px)" } }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            src={store} alt='Wooden crates stacked with apples and grapes in a cold store' loading='lazy'
            className='h-full w-full object-cover'
          />
        </motion.div>
      </div>
    </section>

    <section className='bg-canvas py-16 lg:py-28'>
      <div className='shell'>
        <RevealText text='Our mission' className={heading} />
        <Reveal delay={0.1}>
          <p className='mt-5 max-w-[52ch] text-xl leading-snug lg:text-2xl'>
            To build a trusted, inclusive, and transparent agricultural distribution
            system that empowers producers and serves buyers better.
          </p>
        </Reveal>
        <div className='mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:gap-6'>
          {goals.map(([title, text, kind, ground], index) => (
            <Reveal key={title} delay={(index % 2) * 0.12} y={70} className='h-full'>
              <div className={`group flex h-full items-end justify-between gap-4 rounded-[2rem] p-7 lg:min-h-[320px] lg:p-10 ${ground}`}>
                <div className='max-w-[40ch] self-stretch'>
                  <h3 className='font-display text-[22px] font-extrabold leading-tight tracking-tight lg:text-[30px]'>{title}</h3>
                  <p className='mt-3 text-lg leading-snug'>{text}</p>
                </div>
                <Produce kind={kind} className='w-20 shrink-0 transition-transform duration-500 ease-spring group-hover:-translate-y-4 group-hover:rotate-12 group-hover:scale-125 lg:w-32' />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className='bg-deep text-white'>
      <div className='shell grid gap-8 py-16 lg:grid-cols-2 lg:gap-16 lg:py-28'>
        <div>
          <RevealText text='Why choose Fwan?' className={heading} />
          <Reveal delay={0.15}><Link to='/role' className='btn-zest mt-8 min-h-14 px-9 text-lg'>Join Fwan</Link></Reveal>
        </div>
        <ul className='divide-y divide-white/15'>
          {reasons.map((reason, index) => (
            <Reveal as='li' key={reason} delay={index * 0.08} y={30} className='flex items-center gap-5 py-5 text-xl font-medium lg:text-2xl'>
              <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tomato text-ink'><Icon icon='lucide:check' width={24} height={24} /></span>
              {reason}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default AboutUs;
