import React from "react";
import AboutUsImage from "../../../assets/img/aboutus.webp";
import { Icon } from "@iconify/react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const AboutUs = () => {
  // Animation variants
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className='py-16 lg:py-24 px-6 md:px-12 2xl:px-[95px] bg-[#f8faf8] relative overflow-hidden'>
      {/* Background Accent Decorative Blur */}
      <div className='absolute top-1/3 right-10 w-80 h-80 bg-[#3D8236]/5 rounded-full blur-3xl pointer-events-none' />

      <div className='max-w-[1280px] mx-auto relative z-10'>
        {/* Header Badge & Title */}
        <div className='text-center max-w-2xl mx-auto mb-10 lg:mb-16'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='text-[#3D8236] font-semibold text-sm tracking-widest uppercase bg-[#3D8236]/10 px-4 py-1.5 rounded-full'
          >
            Our Story
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-[28px] md:text-[38px] lg:text-[45px] kodchasan-semibold text-[#1E1E1E] mt-4'
          >
            About Us
          </motion.h2>
        </div>

        {/* Main Content Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center'>
          {/* Image Column */}
          <motion.div
            variants={imageVariants}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: "-50px" }}
            className='relative'
          >
            <div className='relative rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-2xl shadow-gray-200'>
              <img
                src={AboutUsImage}
                alt='About Fwan Agriculture'
                className='w-full h-[320px] md:h-[450px] lg:h-[480px] object-cover hover:scale-105 transition-transform duration-700 ease-out'
              />
            </div>
            {/* Subtle floating badge overlay */}
            <div className='absolute -bottom-6 -right-6 hidden sm:flex items-center gap-3 bg-white p-4 rounded-2xl shadow-lg border border-gray-100'>
              <div className='w-12 h-12 rounded-xl bg-[#3D8236] text-white flex items-center justify-center font-bold text-xl'>
                ✓
              </div>
              <div>
                <p className='text-xs text-gray-500 font-inter'>
                  Direct & Verified
                </p>
                <p className='text-sm font-semibold text-black poppins-semibold'>
                  Farm to Table
                </p>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            variants={fadeInVariants}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: "-50px" }}
            className='flex flex-col justify-center'
          >
            <p className='text-[#191D23] text-[15px] md:text-[18px] lg:text-[20px] poppins-regular leading-[165%] mb-8 opacity-90'>
              Welcome to{" "}
              <span className='text-[#3D8236] font-semibold'>Fwan</span> — where
              technology meets agriculture to create a smarter, fairer, and more
              efficient way to trade farm produce. We started Fwan with a simple
              but powerful vision: to empower farmers and streamline the fresh
              produce supply chain.
            </p>

            <p className='text-gray-600 text-[14px] md:text-[16px] lg:text-[17px] font-inter leading-[160%] mb-8'>
              For too long, small-scale farmers have faced challenges in getting
              fair prices, reaching the right buyers, and dealing with
              middlemen. At the same time, buyers struggle to access fresh,
              affordable, and traceable produce directly from the source. Fwan
              is here to change that.
            </p>

            {/* Action Button */}
            <div>
              <NavLink to='/aboutus' className='inline-block'>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className='group flex items-center gap-3 px-7 py-3.5 rounded-[18px] text-[#1E1E1E] border border-gray-300 font-medium text-[16px] lg:text-[18px] hover:border-[#3D8236] hover:text-[#3D8236] hover:bg-white shadow-sm hover:shadow-md transition-all duration-300'
                >
                  <span>Learn more</span>
                  <Icon
                    icon='tabler:arrow-right'
                    width={22}
                    height={22}
                    className='group-hover:translate-x-1 transition-transform duration-300'
                  />
                </motion.button>
              </NavLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
