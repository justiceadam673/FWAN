import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import produce from "../../../assets/img/signinimg.webp";
import { contact } from "../../../services/contact";

const linkClass = "font-semibold text-brand-dark underline-offset-4 hover:underline";

const Detail = ({ icon, title, children }) => (
  <div className='flex gap-5 py-6'>
    <span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark'>
      <Icon icon={icon} width={22} height={22} />
    </span>
    <div>
      <dt className='text-sm text-gray-600'>{title}</dt>
      {children}
    </div>
  </div>
);

const ContactUs = () => (
  <div className='grid bg-white lg:min-h-[720px] lg:grid-cols-2'>
    <div className='relative h-60 sm:h-80 lg:order-2 lg:h-auto'>
      <img src={produce} alt='' className='absolute inset-0 h-full w-full object-cover' />
    </div>
    <div className='flex justify-end px-5 py-12 md:px-10 lg:py-20'>
      <div className='w-full lg:max-w-[540px]'>
        <h1 className='text-[38px] font-bold leading-tight lg:text-[56px]'>Talk to us</h1>
        <p className='mt-3 text-[17px] leading-relaxed text-gray-700'>
          Whether you have a question, feedback, or need support, the Fwan team is
          here to help.
        </p>

        <a href={contact.phoneHref} className='btn-primary mt-7 w-full text-lg sm:w-auto'>
          <Icon icon='lucide:phone' width={20} height={20} />
          Call {contact.phone}
        </a>

        <dl className='mt-8 divide-y divide-gray-200 border-y border-gray-200'>
          <Detail icon='lucide:clock' title='Phone hours'>
            <dd className='mt-0.5 text-[17px]'>{contact.hours}</dd>
          </Detail>
          <Detail icon='lucide:mail' title='Email'>
            <dd className='mt-0.5 text-[17px]'>
              <a className={linkClass} href={`mailto:${contact.email}`}>{contact.email}</a> for general questions
            </dd>
            <dd className='mt-1 text-[17px]'>
              <a className={linkClass} href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</a> for help with an order
            </dd>
          </Detail>
          <Detail icon='lucide:map-pin' title='Office'>
            <dd className='mt-0.5 text-[17px]'>{contact.address}</dd>
          </Detail>
        </dl>
        <p className='mt-6 text-gray-700'>
          Looking for a quick answer? <Link className={linkClass} to='/#faq'>Read the FAQs</Link>
        </p>
      </div>
    </div>
  </div>
);

export default ContactUs;
