import React from "react";
import Heros from "../../../assets/img/heroimage.webp";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  // Simple fade-in animation variant for the whole section on load
  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      initial='hidden'
      animate='visible'
      variants={fadeInVariants}
      className='relative bg-[#f8faf8] overflow-hidden' // Light, modern neutral background
    >
      <div className='max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center lg:min-h-[600px] xl:min-h-[700px] px-5 md:px-12 2xl:px-[95px] pt-[88px] pb-12 lg:pt-20 lg:pb-0'>
        {/* --- Content Column (Left) --- */}
        <div className='relative z-30 text-black pr-0 lg:pr-12 xl:pr-20 order-2 lg:order-1 mt-6 lg:mt-0'>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className='text-[32px] md:text-[48px] lg:text-[56px] xl:text-[68px] poppins-semibold leading-[120%] tracking-tight mb-4'
          >
            The Marketplace <br className='hidden md:block' />
            For <span className='text-[#3D8236]'>Farmers</span> And{" "}
            <span className='text-[#3D8236]'>Buyers</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className='text-[16px] md:text-[18px] xl:text-[22px] font-inter mb-8 max-w-2xl leading-[160%] text-gray-700'
          >
            Connecting farmers and families directly. Support local agriculture,
            discover fresh produce, and enjoy healthier food straight from the
            source.
          </motion.p>

          {/* CTA Buttons */}
          <div className='flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 text-[16px] xl:text-[18px] font-medium'>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className='w-full sm:w-auto'
            >
              <NavLink to='/farmersignup' className='flex items-center justify-center w-full sm:w-[220px] xl:w-[240px] h-[50px] xl:h-[58px] rounded-[14px] xl:rounded-[18px] bg-[#3D8236] text-white hover:bg-[#2c7125] shadow-sm hover:shadow-lg transition-all duration-300'>
                Join as a Farmer
              </NavLink>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className='w-full sm:w-auto'
            >
              <NavLink to='/buyersignup' className='flex items-center justify-center w-full sm:w-[220px] xl:w-[240px] h-[50px] xl:h-[58px] rounded-[14px] xl:rounded-[18px] bg-white border border-gray-300 text-black hover:border-[#3D8236] hover:text-[#3D8236] shadow-sm hover:shadow-lg transition-all duration-300'>
                Join as a Buyer
              </NavLink>
            </motion.div>
          </div>
          <NavLink to='/collections' className='mt-6 inline-flex min-h-11 items-center font-medium text-[#3D8236] underline underline-offset-4 hover:text-[#2c7125]'>
            Browse produce first
          </NavLink>
        </div>

        {/* --- Image Column (Right) --- */}
        <div className='relative order-1 lg:order-2 flex justify-center lg:justify-end'>
          {/* Subtle decorative background shape behind image */}
          <div className='absolute -top-10 -right-10 w-72 h-72 bg-[#3D8236]/10 rounded-full blur-3xl opacity-70'></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className='relative z-20 w-full max-w-[500px] lg:max-w-none xl:pl-10'
          >
            <img
              src={Heros}
              alt='Baskets of tomatoes, peppers and spices at a market'
              fetchPriority='high'
              className='w-full aspect-[16/10] lg:aspect-auto lg:h-[450px] xl:h-[550px] object-cover rounded-[24px] lg:rounded-[32px] shadow-2xl shadow-gray-200'
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroSection;
