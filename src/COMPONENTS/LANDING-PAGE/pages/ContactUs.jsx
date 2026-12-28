import { Link } from "react-router-dom";
import produce from "../../../assets/img/signinimg.webp";

const linkClass = "font-medium text-[#3D8236] underline-offset-4 hover:underline";

const ContactUs = () => (
  <div className='mx-auto grid max-w-[1280px] items-center gap-10 bg-white px-5 pb-20 pt-8 md:px-10 lg:grid-cols-2 lg:gap-16 lg:pt-4'>
    <img
      src={produce}
      alt=''
      className='aspect-[4/3] w-full rounded-[24px] object-cover lg:aspect-[4/5] lg:max-h-[640px]'
    />
    <div>
      <h1 className='kodchasan-semibold text-[30px] leading-tight text-[#1E1E1E] md:text-[48px]'>Contact us</h1>
      <p className='mt-3 text-base leading-relaxed text-gray-700 md:text-lg'>
        Whether you have a question, feedback, or need support, the Fwan team is
        here to help.
      </p>

      <dl className='mt-8 divide-y divide-gray-200 border-y border-gray-200 text-base'>
        <div className='py-5'>
          <dt className='poppins-semibold text-[#1E1E1E]'>Email</dt>
          <dd className='mt-1 text-gray-700'>
            General: <a className={linkClass} href='mailto:hello@fwan.ng'>hello@fwan.ng</a>
          </dd>
          <dd className='mt-1 text-gray-700'>
            Support: <a className={linkClass} href='mailto:support@fwan.ng'>support@fwan.ng</a>
          </dd>
        </div>
        <div className='py-5'>
          <dt className='poppins-semibold text-[#1E1E1E]'>Phone</dt>
          <dd className='mt-1 text-gray-700'>
            <a className={linkClass} href='tel:+2348001234567'>+234 800 123 4567</a>, Monday to Friday, 9:00 AM to 5:00 PM
          </dd>
        </div>
        <div className='py-5'>
          <dt className='poppins-semibold text-[#1E1E1E]'>Office</dt>
          <dd className='mt-1 text-gray-700'>
            Fwan HQ, Plot 10, Greenfields Avenue, AgroTech District, Lagos, Nigeria
          </dd>
        </div>
      </dl>
      <p className='mt-6 text-gray-700'>
        Looking for a quick answer? <Link className={linkClass} to='/#faq'>Read the FAQs</Link>
      </p>
    </div>
  </div>
);

export default ContactUs;
