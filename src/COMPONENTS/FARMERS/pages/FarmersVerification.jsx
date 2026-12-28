import { Link } from "react-router-dom";
import Logo from "../../../assets/img/fwan.png";
import Produce from "../../GENERAL-UTILITY/Produce";

const FarmersVerification = () => (
  <main className='flex min-h-screen flex-col items-center justify-center bg-zest px-6 py-12 text-center'>
    <Link to='/'>
      <img src={Logo} alt='Fwan home' className='h-10 w-auto' />
    </Link>
    <Produce kind='sprout' className='mt-8 w-48 animate-float lg:w-64' />
    <h1 className='mt-6 max-w-[16ch] text-[34px] font-extrabold leading-[1.06] md:text-[56px]'>
      Farmer verification isn’t open yet
    </h1>
    <p className='mt-3 max-w-lg text-lg'>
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
