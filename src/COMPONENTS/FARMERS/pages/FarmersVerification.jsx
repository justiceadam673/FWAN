import { Link } from "react-router-dom";
import Logo from "../../../assets/img/fwan.png";

const FarmersVerification = () => (
  <main className='flex min-h-screen flex-col items-center justify-center bg-[#f8faf8] px-6 py-12 text-center font-[Poppins]'>
    <Link to='/'>
      <img src={Logo} alt='Fwan home' className='h-10 w-auto' />
    </Link>
    <h1 className='kodchasan-semibold mt-10 text-[30px] leading-tight text-[#1E1E1E] md:text-[42px]'>
      Farmer verification isn’t open yet
    </h1>
    <p className='mt-3 max-w-md leading-relaxed text-gray-600'>
      You can list produce and receive offers without it. Please don’t send your
      NIN or bank details to anyone who says they are verifying you for Fwan.
    </p>
    <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
      <Link to='/farmerslisting' className='flex min-h-12 items-center justify-center rounded-xl bg-[#3D8236] px-6 font-medium text-white hover:bg-[#2c7125]'>
        Go to my listings
      </Link>
      <Link to='/contactus' className='flex min-h-12 items-center justify-center rounded-xl border border-gray-300 bg-white px-6 font-medium text-[#1E1E1E] hover:border-[#3D8236]'>
        Contact us
      </Link>
    </div>
  </main>
);

export default FarmersVerification;
