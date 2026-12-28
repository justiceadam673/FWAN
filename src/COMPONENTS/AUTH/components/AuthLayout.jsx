import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import Logo from "../../../assets/img/fwan.png";

/** Photo beside a form, shared by every sign-in and sign-up page. */
const AuthLayout = ({ image, message, title, subtitle, children, footer }) => (
  <main className='grid min-h-screen bg-white lg:grid-cols-[5fr_6fr]'>
    <aside className='relative isolate hidden overflow-hidden bg-deep text-white lg:block'>
      <div className='sticky top-0 flex h-screen flex-col justify-between p-12'>
        <img src={image} alt='' className='absolute inset-0 -z-20 h-full w-full object-cover' />
        <div className='absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/50 to-deep/30' />
        <Link to='/' className='self-start'>
          <img src={Logo} alt='Fwan home' className='h-12 w-auto brightness-0 invert' />
        </Link>
        <p className='max-w-[16ch] font-display text-[40px] font-bold leading-[1.15]'>{message}</p>
      </div>
    </aside>

    <div className='flex flex-col px-5 py-6 sm:px-10 lg:py-10'>
      <div className='flex items-center justify-between'>
        <Link to='/' className='lg:hidden'>
          <img src={Logo} alt='Fwan home' className='h-9 w-auto' />
        </Link>
        <Link to='/role' className='inline-flex min-h-11 items-center gap-2 font-medium text-gray-700 hover:text-brand-dark'>
          <Icon icon='ic:round-arrow-back' width={20} height={20} />
          Back
        </Link>
      </div>
      <div className='mx-auto my-auto w-full max-w-[440px] py-8'>
        <h1 className='text-[34px] font-bold leading-tight'>{title}</h1>
        <p className='mt-2 text-gray-600'>{subtitle}</p>
        <div className='mt-8'>{children}</div>
        {footer && <p className='mt-8 border-t border-gray-200 pt-6 text-gray-700'>{footer}</p>}
      </div>
    </div>
  </main>
);

export default AuthLayout;
