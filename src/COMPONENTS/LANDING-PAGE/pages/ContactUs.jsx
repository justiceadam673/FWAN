import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Produce from "../../GENERAL-UTILITY/Produce";
import { Reveal, RevealText } from "../../MOTION/Reveal";
import { contact } from "../../../services/contact";

const linkClass = "break-words font-semibold underline underline-offset-4 hover:text-tomato-dark";

const Detail = ({ icon, title, ground, order, children }) => (
  <Reveal delay={order * 0.1} className='h-full'>
    <div className={`h-full rounded-[2rem] p-7 transition-transform duration-500 ease-spring hover:-translate-y-2 lg:p-8 ${ground}`}>
      <Icon icon={icon} width={40} height={40} />
      <h2 className='mt-10 text-xl font-bold lg:mt-16'>{title}</h2>
      <div className='mt-2 space-y-2 text-lg leading-snug'>{children}</div>
    </div>
  </Reveal>
);

const ContactUs = () => (
  <>
    <section className='relative overflow-hidden bg-pink'>
      <div className='shell relative z-10 pb-44 pt-32 lg:pb-24 lg:pt-44'>
        <RevealText as='h1' text='Talk to us' className='text-[clamp(2.6rem,13vw,3.6rem)] font-extrabold leading-none lg:text-[104px]' />
        <p className='mt-5 max-w-[42ch] text-lg leading-snug lg:text-xl'>
          Whether you have a question, feedback, or need support, the Fwan team is
          here to help.
        </p>
        <a href={contact.phoneHref} className='btn-primary mt-8 min-h-16 px-8 text-xl'>
          <Icon icon='lucide:phone' width={22} height={22} />
          Call {contact.phone}
        </a>
      </div>
      {[["chilli", "right-[6%] -bottom-8 w-[38vw] max-w-[360px]", 0.1], ["onion", "right-[44%] -bottom-10 w-[24vw] max-w-[190px] lg:right-[32%]", 0.25]].map(([kind, place, delay]) => (
        <motion.div
          key={kind}
          aria-hidden='true'
          initial={{ y: "110%", rotate: 60 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 11, delay }}
          className={`absolute ${place}`}
        >
          <Produce kind={kind} className='w-full' />
        </motion.div>
      ))}
    </section>

    <section className='bg-white py-14 lg:py-24'>
      <div className='shell'>
        <div className='grid gap-4 md:grid-cols-3 lg:gap-6'>
          <Detail icon='lucide:clock' title='Phone hours' ground='bg-zest' order={0}><p>{contact.hours}</p></Detail>
          <Detail icon='lucide:mail' title='Email' ground='bg-sky' order={1}>
            <p><a className={linkClass} href={`mailto:${contact.email}`}>{contact.email}</a> for general questions</p>
            <p><a className={linkClass} href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</a> for help with an order</p>
          </Detail>
          <Detail icon='lucide:map-pin' title='Office' ground='bg-sun' order={2}><p>{contact.address}</p></Detail>
        </div>
        <p className='mt-8 text-lg'>
          Looking for a quick answer? <Link className={linkClass} to='/#faq'>Read the FAQs</Link>
        </p>
      </div>
    </section>
  </>
);

export default ContactUs;
