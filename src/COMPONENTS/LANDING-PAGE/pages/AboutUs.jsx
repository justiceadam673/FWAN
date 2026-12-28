import { Link } from "react-router-dom";
import About from "../../../assets/img/about.webp";

const goals = [
  ["Empower farmers", "We ensure fairer pay, reduce post-harvest loss, and support farmers with logistics, training, and access to wider markets."],
  ["Enhance access for buyers", "Buyers receive fresh, verified produce with full tracking and delivery options, from warehouse pickup to doorstep drop-offs."],
  ["Reduce waste, promote fair trade", "Our cold-chain storage and smart crates keep produce fresh, while verified quality ensures every product has a buyer."],
  ["Strengthen local economies", "We foster direct, traceable connections between food growers and food users, building stronger, healthier communities."],
];

const reasons = [
  "Transparent pricing, with no hidden charges",
  "Real-time logistics tracking via smart crates",
  "Centralized quality verification for buyer assurance",
  "A clean, mobile-first interface built for rural use",
  "Cold storage, secure handling, and scalable logistics",
];

const AboutUs = () => (
  <div className='bg-white pb-20'>
    <div className='mx-auto max-w-[1280px] px-5 pt-8 md:px-10 lg:pt-4'>
      <h1 className='kodchasan-semibold max-w-3xl text-[30px] leading-tight text-[#1E1E1E] md:text-[48px]'>
        A fairer way to move food from farm to fork
      </h1>
      <img
        src={About}
        alt='Farm produce traded through Fwan'
        className='mt-8 aspect-[16/10] w-full rounded-[24px] object-cover md:aspect-[21/9]'
      />
    </div>

    <div className='mx-auto max-w-[720px] space-y-5 px-5 pt-10 text-base leading-relaxed text-gray-700 md:text-lg lg:pt-14'>
      <p>
        Welcome to Fwan, where innovation meets agriculture to build a fresher,
        smarter, and more equitable food supply chain.
      </p>
      <p>
        Smallholder farmers are often underpaid and under-supported, while
        buyers struggle to get fresh, traceable produce directly from the
        source. Fwan bridges this gap with smart logistics, central hubs, and
        quality verification.
      </p>
      <p>
        Farmers list their produce, deliver it to our Central Hubs, and receive
        payment once quality checks are completed. Buyers, whether individuals,
        restaurants, markets, or retailers, order and pay through our platform,
        confident that what they receive has been properly stored, verified,
        and tracked.
      </p>
    </div>

    <section className='mx-auto max-w-[1280px] px-5 pt-16 md:px-10'>
      <h2 className='kodchasan-semibold text-[26px] text-[#1E1E1E] md:text-[36px]'>Our mission</h2>
      <p className='mt-3 max-w-2xl text-base text-gray-700 md:text-lg'>
        To build a trusted, inclusive, and transparent agricultural distribution
        system that empowers producers and serves buyers better.
      </p>
      <div className='mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2'>
        {goals.map(([title, text]) => (
          <div key={title} className='border-t border-gray-200 pt-5'>
            <h3 className='poppins-semibold text-lg text-[#1E1E1E]'>{title}</h3>
            <p className='mt-2 leading-relaxed text-gray-600'>{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className='mx-auto mt-16 max-w-[1280px] px-5 md:px-10'>
      <div className='rounded-[24px] bg-[#eef4ec] px-6 py-10 md:px-12 md:py-14'>
        <h2 className='kodchasan-semibold text-[26px] text-[#1E1E1E] md:text-[36px]'>Why choose Fwan?</h2>
        <ul className='mt-6 list-disc space-y-3 pl-5 text-base text-gray-800 marker:text-[#3D8236] md:text-lg'>
          {reasons.map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
        <Link to='/role' className='mt-8 inline-flex min-h-12 items-center rounded-xl bg-[#3D8236] px-7 font-medium text-white hover:bg-[#2c7125]'>
          Join Fwan
        </Link>
      </div>
    </section>
  </div>
);

export default AboutUs;
