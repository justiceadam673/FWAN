import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Produce from "../../GENERAL-UTILITY/Produce";
import Logo from "../../../assets/img/fwan.png";
import { contact } from "../../../services/contact";

const columns = [
  {
    title: "Explore",
    links: [
      ["Collections", "/collections"],
      ["About us", "/aboutus"],
      ["Contact us", "/contactus"],
      ["FAQs", "/#faq"],
    ],
  },
  {
    title: "Get started",
    links: [
      ["Join as a farmer", "/farmersignup"],
      ["Join as a buyer", "/buyersignup"],
      ["Sign in", "/role"],
    ],
  },
];

const linkClass = "inline-flex min-h-10 items-center gap-3 text-lg text-white/80 transition duration-300 hover:translate-x-1.5 hover:text-zest";

const row = ["carrot", "tomato", "cabbage", "onion", "pumpkin", "pepper", "strawberry", "potato", "apple"];

const Footer = () => (
  <footer className='overflow-hidden bg-deep text-white'>
    <div className='shell grid grid-cols-2 gap-x-6 gap-y-10 pb-12 pt-14 lg:grid-cols-[2fr_1fr_1fr_1.4fr] lg:pt-20'>
      <div className='col-span-2 lg:col-span-1'>
        <img src={Logo} alt='Fwan' className='h-11 w-auto brightness-0 invert' />
        <p className='mt-5 max-w-[34ch] leading-relaxed text-white/80'>
          Connecting farmers and families directly, for fairer prices and fresher food.
        </p>
      </div>

      {columns.map(({ title, links }) => (
        <div key={title}>
          <h2 className='mb-2 font-sans text-base font-semibold'>{title}</h2>
          <ul>
            {links.map(([name, href]) => (
              <li key={href}><Link to={href} className={linkClass}>{name}</Link></li>
            ))}
          </ul>
        </div>
      ))}

      <div className='col-span-2 lg:col-span-1'>
        <h2 className='mb-2 font-sans text-base font-semibold'>Talk to us</h2>
        <ul>
          <li>
            <a href={contact.phoneHref} className={linkClass}>
              <Icon icon='lucide:phone' width={18} height={18} className='text-zest' />{contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              <Icon icon='lucide:mail' width={18} height={18} className='text-zest' />{contact.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
    {/* A crate's worth of produce pops up as you reach the bottom. */}
    <motion.div
      aria-hidden='true'
      initial='hidden'
      whileInView='shown'
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.06 }}
      className='mx-auto flex h-[13vw] max-w-[1500px] items-start justify-center'
    >
      {row.map((kind, index) => (
        <motion.div
          key={kind}
          variants={{ hidden: { y: "120%", rotate: -40 }, shown: { y: index % 2 ? "8%" : "-6%", rotate: index % 2 ? 8 : -8 } }}
          whileHover={{ y: "-24%", rotate: 14 }}
          transition={{ type: "spring", stiffness: 170, damping: 13 }}
          className='w-[13%] shrink-0 -mx-[0.8%]'
        >
          <Produce kind={kind} className='w-full' />
        </motion.div>
      ))}
    </motion.div>
    <div className='relative bg-zest text-ink'>
      <p className='shell py-5 text-base font-medium'>© {new Date().getFullYear()} Fwan Inc. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
