import React from "react";
import { NavLink } from "react-router-dom";
import Img from "../../../assets/img/heroimage.webp";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const AuthRole = () => {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const activeRoles = [
    {
      title: "Farmer",
      description: "Sign up as a farmer to sell your produce directly.",
      path: "/farmersignup",
      icon: "fluent-emoji-flat:sheaf-of-rice",
    },
    {
      title: "Buyer",
      description: "Sign up as a buyer to purchase fresh, verified produce.",
      path: "/buyersignup",
      icon: "fluent-emoji-flat:shopping-cart",
    },
    {
      title: "Administrator",
      description: "Manage FWAN users, listings and payments.",
      path: "/adminsignin",
      icon: "lucide:shield-check",
    },
  ];

  const disabledRoles = [
    {
      title: "Logistics",
      description: "Sign up as a delivery partner to handle logistics.",
      icon: "fluent-emoji-flat:delivery-truck",
    },
  ];

  return (
    <main className='relative min-h-screen w-full flex items-center justify-center p-4 md:p-8 overflow-hidden bg-slate-900 font-[Poppins]'>
      {/* Background Hero Image with Blur Overlay */}
      <div className='absolute inset-0 z-0'>
        <img
          src={Img}
          alt='Agriculture backdrop'
          className='w-full h-full object-cover scale-105'
        />
        <div className='absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-black/90 backdrop-blur-sm'></div>
      </div>

      {/* Main Glassmorphic Container */}
      <motion.div
        variants={containerVariants}
        initial='hidden'
        animate='visible'
        className='relative z-10 w-full max-w-[1100px] bg-white/95 backdrop-blur-xl rounded-[28px] shadow-2xl overflow-hidden border border-white/20 my-auto'
      >
        <div className='p-6 md:p-10 lg:p-12'>
          {/* Top Back Navigation Button */}
          <div className='flex items-center justify-between mb-8'>
            <NavLink to='/'>
              <motion.button
                whileHover={{ scale: 1.05, x: -3 }}
                whileTap={{ scale: 0.95 }}
                className='flex items-center gap-2 text-gray-600 hover:text-[#3D8236] transition-colors font-medium text-sm md:text-base bg-gray-100/80 px-4 py-2 rounded-full'
              >
                <Icon icon='ic:round-arrow-back' width={20} height={20} />
                <span>Back to Home</span>
              </motion.button>
            </NavLink>

            <span className='text-xs md:text-sm font-semibold text-[#3D8236] bg-[#3D8236]/10 px-3.5 py-1.5 rounded-full'>
              Fwan Onboarding
            </span>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center'>
            {/* Left Column: Role Options (Spans 8 cols on lg) */}
            <div className='lg:col-span-7 flex flex-col'>
              <motion.div variants={itemVariants} className='mb-6'>
                <h1 className='text-[26px] md:text-[36px] lg:text-[40px] font-bold text-[#1E1E1E] tracking-tight leading-tight'>
                  Choose Your Role
                </h1>
                <p className='text-gray-500 text-sm md:text-base font-inter mt-1'>
                  Select how you want to interact with the Fwan marketplace.
                </p>
              </motion.div>

              {/* Active Roles Grid */}
              <motion.div
                variants={itemVariants}
                className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4'
              >
                {activeRoles.map((role, idx) => (
                  <NavLink key={idx} to={role.path} className='block'>
                    <motion.div
                      whileHover={{ scale: 1.03, y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      className='group h-full bg-white border border-gray-200 rounded-[20px] p-5 shadow-sm hover:shadow-xl hover:border-[#3D8236] transition-all duration-300 flex flex-col justify-between'
                    >
                      <div>
                        <div className='flex justify-between items-center mb-3'>
                          <div className='w-10 h-10 rounded-xl bg-[#3D8236]/10 flex items-center justify-center text-2xl'>
                            <Icon icon={role.icon} />
                          </div>
                          <Icon
                            icon='tabler:arrow-right'
                            className='text-gray-400 group-hover:text-[#3D8236] group-hover:translate-x-1 transition-all'
                            width={20}
                            height={20}
                          />
                        </div>
                        <h2 className='text-lg md:text-xl font-bold text-[#1E1E1E] group-hover:text-[#3D8236] transition-colors'>
                          {role.title}
                        </h2>
                        <p className='text-xs md:text-sm text-gray-500 font-inter mt-1 leading-relaxed'>
                          {role.description}
                        </p>
                      </div>
                    </motion.div>
                  </NavLink>
                ))}
              </motion.div>

              {/* Coming Soon Roles */}
              <motion.div
                variants={itemVariants}
                className='grid grid-cols-1 sm:grid-cols-2 gap-4'
              >
                {disabledRoles.map((role, idx) => (
                  <div
                    key={idx}
                    className='bg-gray-100/70 border border-gray-200 rounded-[20px] p-5 cursor-not-allowed opacity-75 relative overflow-hidden'
                  >
                    <div className='flex justify-between items-center mb-3'>
                      <div className='w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center text-2xl grayscale'>
                        <Icon icon={role.icon} />
                      </div>
                      <span className='text-[10px] font-semibold uppercase tracking-wider bg-gray-200 text-gray-600 px-2 py-0.5 rounded-md flex items-center gap-1'>
                        <Icon icon='uil:lock' width={12} height={12} />
                        Soon
                      </span>
                    </div>
                    <h2 className='text-lg font-bold text-gray-700'>
                      {role.title}
                    </h2>
                    <p className='text-xs text-gray-500 font-inter mt-1 leading-relaxed'>
                      {role.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Divider Line (lg screens) */}
            <div className='hidden lg:flex lg:col-span-1 h-full min-h-[340px] items-center justify-center'>
              <div className='w-px h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent'></div>
            </div>

            {/* Right Column: Existing User Actions & Support (Spans 4 cols on lg) */}
            <motion.div
              variants={itemVariants}
              className='lg:col-span-4 flex flex-col justify-center space-y-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-gray-100'
            >
              {/* Login Block */}
              <div className='bg-[#f8faf8] border border-gray-100 p-5 rounded-[20px]'>
                <h3 className='text-sm md:text-base font-semibold text-gray-800 mb-1'>
                  Already have an account?
                </h3>
                <p className='text-xs text-gray-500 font-inter mb-4'>
                  Log in directly to your vendor or buyer dashboard.
                </p>

                <div className='flex flex-col gap-2.5'>
                  <NavLink to='/farmersignin'>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className='w-full py-2.5 px-4 rounded-[12px] text-sm font-medium border border-[#3D8236] text-[#3D8236] hover:bg-[#3D8236] hover:text-white transition-all duration-300 flex items-center justify-between'
                    >
                      <span>Farmer Log In</span>
                      <Icon icon='uil:angle-right-b' width={18} height={18} />
                    </motion.button>
                  </NavLink>

                  <NavLink to='/buyersignin'>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className='w-full py-2.5 px-4 rounded-[12px] text-sm font-medium border border-[#3D8236] text-[#3D8236] hover:bg-[#3D8236] hover:text-white transition-all duration-300 flex items-center justify-between'
                    >
                      <span>Buyer Log In</span>
                      <Icon icon='uil:angle-right-b' width={18} height={18} />
                    </motion.button>
                  </NavLink>
                </div>
              </div>

              {/* Support Card */}
              <div className='flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-[16px]'>
                <div className='w-10 h-10 rounded-full bg-[#3D8236]/10 text-[#3D8236] flex items-center justify-center shrink-0'>
                  <Icon icon='uil:question-circle' width={22} height={22} />
                </div>
                <div>
                  <p className='text-xs text-gray-500 font-inter'>
                    Need assistance?
                  </p>
                  <NavLink
                    to='/contactus'
                    className='text-sm font-semibold text-[#3D8236] hover:underline'
                  >
                    Contact Fwan Support →
                  </NavLink>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default AuthRole;
