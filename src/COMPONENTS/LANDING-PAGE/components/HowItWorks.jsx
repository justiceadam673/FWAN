import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RevealText } from "../../MOTION/Reveal";
import { EarningsScene, OfferScene, PayScene, PhotoScene, SearchScene, TruckScene } from "./StepScenes";

const journeys = {
  buyer: {
    label: "I’m buying",
    cta: { to: "/buyersignup", text: "Join as a buyer" },
    steps: [
      ["Find produce", "Search listings by crop, farmer or place, and compare prices.", SearchScene, "bg-zest"],
      ["Make an offer", "Say how much you need, what you’ll pay, and where to deliver it.", OfferScene, "bg-pink"],
      ["Pay when it’s accepted", "The farmer accepts or counters. You pay from your cart.", PayScene, "bg-sky"],
      ["Track and confirm", "Follow the delivery, then confirm when it reaches you.", TruckScene, "bg-sun"],
    ],
  },
  farmer: {
    label: "I’m selling",
    cta: { to: "/farmersignup", text: "Join as a farmer" },
    steps: [
      ["List your harvest", "Add a photo, the quantity you have, and your price.", PhotoScene, "bg-pink"],
      ["Review offers", "Accept, reject, or send back a counter-offer.", OfferScene, "bg-zest"],
      ["Send the order", "Update the delivery status so the buyer knows where it is.", TruckScene, "bg-sun"],
      ["See what you’ve earned", "Your dashboard adds up paid orders month by month.", EarningsScene, "bg-sky"],
    ],
  },
};

const HowItWorks = () => {
  const [active, setActive] = useState("buyer");
  const { steps, cta } = journeys[active];

  return (
    <section className='bg-canvas py-16 lg:py-28'>
      <div className='shell'>
        <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
          <RevealText text='How Fwan works' className='text-[34px] font-extrabold leading-[1.05] lg:text-[60px]' />
          <div className='flex self-start rounded-full bg-white p-1.5 lg:self-auto' role='group' aria-label='Choose buying or selling'>
            {Object.entries(journeys).map(([key, { label }]) => (
              <button
                key={key}
                type='button'
                aria-pressed={active === key}
                onClick={() => setActive(key)}
                className={`relative isolate min-h-12 rounded-full px-6 font-semibold transition-colors duration-300 ${active === key ? "text-white" : "hover:text-tomato-dark"}`}
              >
                {active === key && (
                  <motion.span layoutId='journey' transition={{ type: "spring", stiffness: 380, damping: 30 }} className='absolute inset-0 -z-10 rounded-full bg-deep' />
                )}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Each card sticks a little lower than the last, so they stack up as you scroll. */}
        <ol key={active} className='mt-10 space-y-5 lg:mt-14'>
          {steps.map(([title, text, Scene, ground], index) => (
            <li key={title} className='sticky' style={{ top: `calc(5.5rem + ${index * 14}px)` }}>
              <div className={`grid min-h-[430px] overflow-hidden rounded-[2rem] shadow-[0_-10px_30px_rgb(42_15_51/0.08)] lg:min-h-[420px] lg:grid-cols-2 lg:rounded-[2.75rem] ${ground}`}>
                <div className='flex flex-col justify-center p-7 pb-2 lg:p-14'>
                  <h3 className='font-display text-[28px] font-extrabold leading-[1.08] tracking-tight lg:text-[46px]'>{title}</h3>
                  <p className='mt-3 max-w-[36ch] text-lg leading-snug lg:mt-5 lg:text-xl'>{text}</p>
                </div>
                <div className='h-[260px] px-6 lg:h-auto lg:px-10' aria-hidden='true'><Scene /></div>
              </div>
            </li>
          ))}
        </ol>

        <div className='mt-10 text-center'>
          <Link to={cta.to} className='btn-primary min-h-14 w-full text-lg sm:w-auto sm:px-10'>{cta.text}</Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
