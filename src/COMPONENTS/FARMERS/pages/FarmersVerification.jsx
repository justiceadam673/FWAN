import { Link } from "react-router-dom";
import Logo from "../../../assets/img/fwan.png";

const FarmersVerification = () => (
  <main className='flex min-h-screen flex-col items-center justify-center bg-canvas px-6 py-12 text-center'>
    <Link to='/'>
      <img src={Logo} alt='Fwan home' className='h-10 w-auto' />
    </Link>
    <h1 className='mt-10 font-bold text-[30px] leading-tight md:text-[42px]'>
      Farmer verification isn’t open yet
    </h1>
    <p className='mt-3 max-w-md leading-relaxed text-gray-600'>
      You can list produce and receive offers without it. Please don’t send your
      NIN or bank details to anyone who says they are verifying you for Fwan.
    </p>
    <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
      <Link to='/farmerslisting' className='btn-primary'>
        Go to my listings
      </Link>
      <Link to='/contactus' className='btn-outline'>
        Contact us
      </Link>
    </div>
  </main>
);

export default FarmersVerification;
