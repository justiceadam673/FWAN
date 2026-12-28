import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import About from "../../../assets/img/about.webp";

const goals = [
  ["Empower farmers", "We ensure fairer pay, reduce post-harvest loss, and support farmers with logistics, training, and access to wider markets.", "lucide:leaf"],
  ["Enhance access for buyers", "Buyers receive fresh, verified produce with full tracking and delivery options, from warehouse pickup to doorstep drop-offs.", "lucide:shopping-bag"],
  ["Reduce waste, promote fair trade", "Our cold-chain storage and smart crates keep produce fresh, while verified quality ensures every product has a buyer.", "mdi:handshake"],
  ["Strengthen local economies", "We foster direct, traceable connections between food growers and food users, building stronger, healthier communities.", "lucide:users"],
];

const reasons = [
  "Transparent pricing, with no hidden charges",
  "Real-time logistics tracking via smart crates",
  "Centralized quality verification for buyer assurance",
  "A clean, mobile-first interface built for rural use",
  "Cold storage, secure handling, and scalable logistics",
];

const AboutUs = () => (
  <>
    <section className='relative isolate overflow-hidden bg-deep text-white'>
      <img
        src={About}
        alt='Wooden crates stacked with apples and grapes in a cold store'
        className='absolute inset-0 -z-10 h-full w-full scale-105 object-cover'
      />
      <div className='absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/70 to-deep/20' />
      <div className='shell flex min-h-[420px] items-end pb-10 pt-28 lg:min-h-[540px] lg:pb-16'>
        <h1 className='max-w-[16ch] text-[38px] font-bold leading-[1.1] lg:text-[64px]'>
          A fairer way to move food from farm to fork
        </h1>
      </div>
    </section>

    <section className='shell grid gap-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24'>
      <p className='text-[22px] font-medium leading-snug lg:text-[30px]'>
        Smallholder farmers are often underpaid and under-supported, while buyers
        struggle to get fresh, traceable produce directly from the source.
      </p>
      <div className='space-y-5 text-[17px] leading-relaxed text-gray-700'>
        <p>
          Fwan bridges this gap with smart logistics, central hubs, and quality
          verification.
        </p>
        <p>
          Farmers list their produce, deliver it to our Central Hubs, and receive
          payment once quality checks are completed. Buyers, whether individuals,
          restaurants, markets, or retailers, order and pay through our platform,
          confident that what they receive has been properly stored, verified,
          and tracked.
        </p>
      </div>
    </section>

    <section className='bg-brand-soft py-14 lg:py-24'>
      <div className='shell'>
        <h2 className='text-[30px] font-bold lg:text-[40px]'>Our mission</h2>
        <p className='mt-3 max-w-[60ch] text-lg leading-relaxed text-gray-700'>
          To build a trusted, inclusive, and transparent agricultural distribution
          system that empowers producers and serves buyers better.
        </p>
        <div className='mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2'>
          {goals.map(([title, text, icon]) => (
            <div key={title} className='flex gap-5'>
              <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-white'>
                <Icon icon={icon} width={26} height={26} />
              </span>
              <div>
                <h3 className='text-xl font-semibold'>{title}</h3>
                <p className='mt-2 leading-relaxed text-gray-700'>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className='shell grid gap-8 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24'>
      <div>
        <h2 className='text-[30px] font-bold lg:text-[40px]'>Why choose Fwan?</h2>
        <Link to='/role' className='btn-primary mt-6'>Join Fwan</Link>
      </div>
      <ul className='divide-y divide-gray-200 border-y border-gray-200 text-lg'>
        {reasons.map((reason) => (
          <li key={reason} className='flex items-start gap-4 py-4'>
            <Icon icon='lucide:check' width={24} height={24} className='mt-0.5 shrink-0 text-brand' />
            {reason}
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default AboutUs;
