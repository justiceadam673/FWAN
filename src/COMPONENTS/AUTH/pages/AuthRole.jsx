import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import Logo from "../../../assets/img/fwan.png";
import farmerPhoto from "../../../assets/img/signupimg.webp";
import buyerPhoto from "../../../assets/img/signinimg.webp";

const roles = [
  {
    title: "I’m a farmer",
    text: "List your harvest and receive offers from buyers.",
    photo: farmerPhoto,
    signUp: "/farmersignup",
    signIn: "/farmersignin",
  },
  {
    title: "I’m a buyer",
    text: "Find fresh produce and name your price.",
    photo: buyerPhoto,
    signUp: "/buyersignup",
    signIn: "/buyersignin",
  },
];

const linkClass = "font-medium text-brand-dark underline underline-offset-4";

const AuthRole = () => (
  <main className='min-h-screen bg-canvas'>
    <div className='shell flex items-center justify-between py-5'>
      <Link to='/'><img src={Logo} alt='Fwan home' className='h-10 w-auto' /></Link>
      <Link to='/' className='inline-flex min-h-11 items-center gap-2 font-medium text-gray-700 hover:text-brand-dark'>
        <Icon icon='ic:round-arrow-back' width={20} height={20} />
        Home
      </Link>
    </div>

    <div className='mx-auto w-full max-w-[1000px] px-5 pb-16 pt-6 md:px-10 lg:pt-10'>
      <h1 className='text-center text-[34px] font-bold leading-tight lg:text-[48px]'>How will you use Fwan?</h1>

      <div className='mt-8 grid gap-6 md:grid-cols-2 lg:mt-12'>
        {roles.map((role) => (
          <section key={role.signUp} className='overflow-hidden rounded-3xl border border-gray-200 bg-white'>
            <img src={role.photo} alt='' className='h-40 w-full object-cover md:h-64' />
            <div className='p-6'>
              <h2 className='text-2xl font-bold'>{role.title}</h2>
              <p className='mt-1 text-gray-600'>{role.text}</p>
              <div className='mt-5 flex gap-3'>
                <Link to={role.signUp} className='btn-primary flex-1 px-3'>Join</Link>
                <Link to={role.signIn} className='btn-outline flex-1 px-3'>Sign in</Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <p className='mt-10 text-center text-gray-600'>
        Delivery partner accounts are coming soon. Need help? <Link to='/contactus' className={linkClass}>Contact us</Link>
      </p>
      <p className='mt-3 text-center text-gray-600'>
        <Link to='/adminsignin' className={linkClass}>Administrator sign in</Link>
      </p>
    </div>
  </main>
);

export default AuthRole;
