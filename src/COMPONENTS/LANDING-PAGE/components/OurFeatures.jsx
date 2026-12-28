import { Icon } from "@iconify/react";

const features = [
  {
    icon: "lucide:map-pin",
    title: "Follow every crate",
    text: "GPS-enabled crates show where your goods are, and help keep them safe and at the right temperature from farm to delivery.",
  },
  {
    icon: "lucide:shield-check",
    title: "Payment held until quality is checked",
    text: "Buyers pay when they order. Farmers are paid once the produce passes quality checks at our Central Hubs.",
  },
  {
    icon: "lucide:users",
    title: "Farmers and buyers, directly",
    text: "Sell to families, hotels, restaurants and markets without a chain of middlemen in between.",
  },
];

const OurFeatures = () => (
  <section className='bg-deep py-14 text-white lg:py-24'>
    <div className='shell'>
      <h2 className='max-w-[18ch] text-[30px] font-bold leading-tight lg:text-[44px]'>
        A fairer trade, from field to table
      </h2>
      <div className='mt-10 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-14 lg:gap-14'>
        {features.map((feature) => (
          <div key={feature.title}>
            <Icon icon={feature.icon} width={40} height={40} className='text-maize' />
            <h3 className='mt-5 text-xl font-semibold leading-snug'>{feature.title}</h3>
            <p className='mt-3 leading-relaxed text-white/80'>{feature.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default OurFeatures;
