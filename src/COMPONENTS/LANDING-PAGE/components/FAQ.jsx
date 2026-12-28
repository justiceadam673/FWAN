import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Reveal, RevealText } from "../../MOTION/Reveal";
import { contact } from "../../../services/contact";

const faqs = [
  {
    question: "How long is the delivery?",
    answer:
      "Delivery typically takes 2 days and a maximum of 4 days depending on location. If a delay exceeds this timeline, we provide a full refund.",
  },
  {
    question: "Are the farm produce organic?",
    answer:
      "Yes, all farm produce listed on Fwan is certified organic, quality-checked, and grown naturally by verified local farmers.",
  },
  {
    question: "Is Pickup available for buyers?",
    answer:
      "Yes! Pickup is available at designated central hubs or directly from selected farm locations depending on your order preferences.",
  },
  {
    question: "Are dehydrated foods available?",
    answer:
      "Yes, we offer a dedicated range of premium dehydrated farm products, preserved naturally to retain nutrients and flavor.",
  },
  {
    question: "Can a farmer review or update produce listings?",
    answer:
      "Absolutely. Farmers can log into their vendor dashboard at any time to update stock quantities, prices, descriptions, and media.",
  },
  {
    question: "Do you have a physical location?",
    answer:
      "Yes, our Central Logistics Hub and office headquarters are open for verified visits and partner inquiries. Contact us for direct directions.",
  },
];

const Question = ({ question, answer, open, onToggle }) => {
  const id = useId();
  return (
    <div className={`rounded-3xl transition-colors duration-300 ${open ? "bg-zest" : "bg-white hover:bg-pink"}`}>
      <h3>
        <button
          type='button'
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className='flex min-h-18 w-full items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left text-lg font-semibold lg:px-7 lg:text-xl'
        >
          {question}
          <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-deep text-white'>
            <Icon icon='lucide:plus' width={22} height={22} />
          </motion.span>
        </button>
      </h3>
      <motion.div
        id={id}
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className='overflow-hidden'
      >
        <p className='max-w-[62ch] px-5 pb-6 text-lg leading-snug lg:px-7'>{answer}</p>
      </motion.div>
    </div>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id='faq' className='scroll-mt-20 bg-canvas py-16 lg:py-28'>
      <div className='shell grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16'>
        <div className='lg:sticky lg:top-32 lg:self-start'>
          <RevealText text='Questions people ask us' className='text-[34px] font-extrabold leading-[1.05] lg:text-[52px]' />
          <Reveal delay={0.15}>
            <p className='mt-5 text-lg leading-snug text-gray-700'>
              Can’t find your answer? Call us on{" "}
              <a href={contact.phoneHref} className='whitespace-nowrap font-semibold text-brand underline underline-offset-4'>{contact.phone}</a>
              {" "}or see{" "}
              <Link to='/contactus' className='font-semibold text-brand underline underline-offset-4'>other ways to reach us</Link>.
            </p>
          </Reveal>
        </div>
        <div className='space-y-3'>
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.06} y={30}>
              <Question {...faq} open={open === index} onToggle={() => setOpen(open === index ? -1 : index)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
