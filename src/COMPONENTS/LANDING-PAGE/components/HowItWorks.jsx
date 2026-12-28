import { useState } from "react";
import { Link } from "react-router-dom";

const journeys = {
  buyer: {
    label: "I’m buying",
    cta: { to: "/buyersignup", text: "Join as a buyer" },
    steps: [
      ["Find produce", "Search listings by crop, farmer or place, and compare prices."],
      ["Make an offer", "Say how much you need, what you’ll pay, and where to deliver it."],
      ["Pay when it’s accepted", "The farmer accepts or counters. You pay from your cart."],
      ["Track and confirm", "Follow the delivery, then confirm when it reaches you."],
    ],
  },
  farmer: {
    label: "I’m selling",
    cta: { to: "/farmersignup", text: "Join as a farmer" },
    steps: [
      ["List your harvest", "Add a photo, the quantity you have, and your price."],
      ["Review offers", "Accept, reject, or send back a counter-offer."],
      ["Send the order", "Update the delivery status so the buyer knows where it is."],
      ["See what you’ve earned", "Your dashboard adds up paid orders month by month."],
    ],
  },
};

const HowItWorks = () => {
  const [active, setActive] = useState("buyer");
  const { steps, cta } = journeys[active];

  return (
    <section className='bg-white px-5 py-16 md:px-12 lg:py-24'>
      <div className='mx-auto max-w-[1280px]'>
        <div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
          <h2 className='kodchasan-semibold text-[28px] leading-tight text-[#1E1E1E] md:text-[40px]'>How Fwan works</h2>
          <div className='flex self-start rounded-xl bg-[#eef4ec] p-1' role='group' aria-label='Choose buying or selling'>
            {Object.entries(journeys).map(([key, { label }]) => (
              <button
                key={key}
                type='button'
                aria-pressed={active === key}
                onClick={() => setActive(key)}
                className={`min-h-11 rounded-lg px-5 text-sm font-medium transition-colors ${
                  active === key ? "bg-[#3D8236] text-white" : "text-[#2c5f27] hover:text-[#1E1E1E]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ol className='mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
          {steps.map(([title, text], index) => (
            <li key={title} className='border-t-2 border-[#3D8236] pt-5'>
              <span className='text-sm font-medium text-[#3D8236]'>Step {index + 1}</span>
              <h3 className='poppins-semibold mt-1 text-lg text-[#1E1E1E]'>{title}</h3>
              <p className='mt-2 text-[15px] leading-relaxed text-gray-600'>{text}</p>
            </li>
          ))}
        </ol>

        <Link
          to={cta.to}
          className='mt-10 inline-flex min-h-12 items-center rounded-xl bg-[#3D8236] px-7 font-medium text-white transition-colors hover:bg-[#2c7125]'
        >
          {cta.text}
        </Link>
      </div>
    </section>
  );
};

export default HowItWorks;
