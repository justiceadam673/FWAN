import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Logo from "../../../assets/img/fwan.png";
import Produce from "../../GENERAL-UTILITY/Produce";
import { RevealText } from "../../MOTION/Reveal";

const roles = [
  {
    title: "I’m a farmer",
    text: "List your harvest and receive offers from buyers.",
    kinds: ["onion", "pumpkin", "carrot"],
    ground: "bg-zest",
    signUp: "/farmersignup",
    signIn: "/farmersignin",
  },
  {
    title: "I’m a buyer",
    text: "Find fresh produce and name your price.",
    kinds: ["cabbage", "tomato", "pepper"],
    ground: "bg-pink",
    signUp: "/buyersignup",
    signIn: "/buyersignin",
  },
];

const linkClass = "font-semibold underline underline-offset-4 hover:text-tomato-dark";

const AuthRole = () => (
  <main className='min-h-screen bg-white'>
    <div className='shell flex items-center justify-between py-5'>
      <Link to='/'><img src={Logo} alt='Fwan home' className='h-10 w-auto' /></Link>
      <Link to='/' className='group inline-flex min-h-11 items-center gap-2 font-semibold'>
        <Icon icon='tabler:arrow-right' width={20} height={20} className='rotate-180 transition-transform duration-300 group-hover:-translate-x-1' />
        Home
      </Link>
    </div>

    <div className='shell pb-14 pt-4 lg:pt-8'>
      <RevealText as='h1' text='How will you use Fwan?' className='text-center text-[34px] font-extrabold leading-[1.06] lg:text-[60px]' />

      <div className='mt-8 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6'>
        {roles.map((role, order) => (
          <motion.section
            key={role.signUp}
            initial={{ opacity: 0, y: 90, rotate: order ? 4 : -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 110, damping: 15, delay: 0.15 + order * 0.12 }}
            className={`group overflow-hidden rounded-[2.5rem] ${role.ground}`}
          >
            <div className='flex h-40 items-end justify-center overflow-hidden sm:h-52 lg:h-72' aria-hidden='true'>
              {role.kinds.map((kind, index) => (
                <Produce
                  key={kind}
                  kind={kind}
                  className={`transition-transform duration-500 ease-spring ${index === 1 ? "z-10 w-[44%] max-w-72 group-hover:-translate-y-5 group-hover:scale-110" : "-mx-[4%] w-[32%] max-w-52 group-hover:-translate-y-9"} ${index === 0 ? "group-hover:-rotate-12" : index === 2 ? "group-hover:rotate-12" : ""}`}
                />
              ))}
            </div>
            <div className='p-6 pt-5 lg:p-9'>
              <h2 className='text-[28px] font-extrabold leading-tight lg:text-[40px]'>{role.title}</h2>
              <p className='mt-2 text-lg'>{role.text}</p>
              <div className='mt-6 flex gap-3'>
                <Link to={role.signUp} className='btn-primary min-h-14 flex-1 px-3 text-lg'>Join</Link>
                <Link to={role.signIn} className='btn min-h-14 flex-1 bg-white px-3 text-lg hover:bg-ink hover:text-white'>Sign in</Link>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      <p className='mt-10 text-center text-gray-700'>
        Delivery partner accounts are coming soon. Need help? <Link to='/contactus' className={linkClass}>Contact us</Link>
      </p>
      <p className='mt-3 text-center'><Link to='/adminsignin' className={linkClass}>Administrator sign in</Link></p>
    </div>
  </main>
);

export default AuthRole;
