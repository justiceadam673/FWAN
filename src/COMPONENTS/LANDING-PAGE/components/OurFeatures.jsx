import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Icon } from "@iconify/react";
import { Reveal } from "../../MOTION/Reveal";

const statement =
  "Farmers earn more from what they grow. Buyers know where their food comes from. That’s a fairer trade, from field to table.";

const features = [
  {
    icon: "lucide:map-pin",
    title: "Follow every crate",
    text: "GPS-enabled crates show where your goods are, and help keep them safe and at the right temperature from farm to delivery.",
    look: "bg-zest text-ink",
  },
  {
    icon: "lucide:shield-check",
    title: "Payment held until quality is checked",
    text: "Buyers pay when they order. Farmers are paid once the produce passes quality checks at our Central Hubs.",
    look: "bg-tomato text-ink",
  },
  {
    icon: "lucide:users",
    title: "Farmers and buyers, directly",
    text: "Sell to families, hotels, restaurants and markets without a chain of middlemen in between.",
    look: "bg-deep-raised text-white",
  },
];

const Word = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

const OurFeatures = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");

  return (
    <section className='bg-deep py-20 text-white lg:py-36'>
      <div className='shell'>
        {/* Words light up as the section scrolls past. */}
        <h2 ref={ref} className='max-w-[22ch] text-[30px] font-bold leading-[1.18] text-wrap lg:text-[60px]'>
          <span className='sr-only'>{statement}</span>
          <span aria-hidden='true'>
            {words.map((word, index) => (
              <Word key={index} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>{word}</Word>
            ))}
          </span>
        </h2>

        <div className='mt-14 grid gap-4 md:grid-cols-3 lg:mt-24 lg:gap-6'>
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.12} y={70} className='h-full'>
              <div className={`group flex h-full min-h-[300px] flex-col justify-between gap-10 rounded-[2rem] p-7 transition-transform duration-500 ease-spring hover:-translate-y-3 hover:-rotate-1 lg:min-h-[400px] lg:p-9 ${feature.look}`}>
                <Icon icon={feature.icon} width={64} height={64} className='transition-transform duration-500 ease-spring group-hover:rotate-12 group-hover:scale-125' />
                <div>
                  <h3 className='font-display text-xl font-bold leading-tight tracking-tight lg:text-2xl'>{feature.title}</h3>
                  <p className='mt-3 text-lg leading-snug'>{feature.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurFeatures;
