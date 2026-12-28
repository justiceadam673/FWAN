import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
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

const linkClass = "inline-flex min-h-10 items-center gap-3 text-white/80 transition-colors hover:text-white";

const Footer = () => (
  <footer className='bg-deep text-white'>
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
              <Icon icon='lucide:phone' width={18} height={18} className='text-maize' />{contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              <Icon icon='lucide:mail' width={18} height={18} className='text-maize' />{contact.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className='border-t border-white/15'>
      <p className='shell py-6 text-sm text-white/70'>© {new Date().getFullYear()} Fwan Inc. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
