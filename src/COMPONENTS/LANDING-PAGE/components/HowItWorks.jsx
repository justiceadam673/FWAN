import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const journeys = {
  buyer: {
    label: "I’m buying",
    cta: { to: "/buyersignup", text: "Join as a buyer" },
    steps: [
      ["Find produce", "Search listings by crop, farmer or place, and compare prices.", "lucide:search"],
      ["Make an offer", "Say how much you need, what you’ll pay, and where to deliver it.", "mdi:handshake"],
      ["Pay when it’s accepted", "The farmer accepts or counters. You pay from your cart.", "lucide:credit-card"],
      ["Track and confirm", "Follow the delivery, then confirm when it reaches you.", "lucide:truck"],
    ],
  },
  farmer: {
    label: "I’m selling",
    cta: { to: "/farmersignup", text: "Join as a farmer" },
    steps: [
      ["List your harvest", "Add a photo, the quantity you have, and your price.", "lucide:camera"],
      ["Review offers", "Accept, reject, or send back a counter-offer.", "mdi:handshake"],
      ["Send the order", "Update the delivery status so the buyer knows where it is.", "lucide:truck"],
      ["See what you’ve earned", "Your dashboard adds up paid orders month by month.", "mdi:wallet-outline"],
    ],
  },
};

const HowItWorks = () => {
  const [active, setActive] = useState("buyer");
  const { steps, cta } = journeys[active];

  return (
    <section className='bg-white py-14 lg:py-24'>
      <div className='shell'>
        <div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
          <h2 className='text-[30px] font-bold leading-tight lg:text-[40px]'>How Fwan works</h2>
          <div className='flex self-start rounded-xl bg-brand-soft p-1' role='group' aria-label='Choose buying or selling'>
            {Object.entries(journeys).map(([key, { label }]) => (
              <button
                key={key}
                type='button'
                aria-pressed={active === key}
                onClick={() => setActive(key)}
                className={`min-h-11 rounded-lg px-5 font-medium transition-colors ${
                  active === key ? "bg-deep text-white" : "text-brand-dark hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ol className='mt-10 grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-0'>
          {steps.map(([title, text, icon], index) => (
            <li key={title} className='relative flex gap-5 pb-8 last:pb-0 sm:block sm:pb-0 lg:pr-8'>
              {index < steps.length - 1 && (
                <span aria-hidden='true' className='absolute bottom-0 left-7 top-14 w-0.5 bg-brand-soft sm:hidden lg:bottom-auto lg:left-14 lg:right-0 lg:top-7 lg:block lg:h-0.5 lg:w-auto' />
              )}
              <span className='relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-white'>
                <Icon icon={icon} width={26} height={26} />
              </span>
              <div className='sm:mt-5'>
                <h3 className='text-lg font-semibold'>{title}</h3>
                <p className='mt-1.5 leading-relaxed text-gray-600'>{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link to={cta.to} className='btn-primary mt-10 w-full sm:w-auto'>
          {cta.text}
        </Link>
      </div>
    </section>
  );
};

export default HowItWorks;
