import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Vector from "../../../assets/img/Vector.png"; // Adjust path if necessary

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const footerContainerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const exploreLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/aboutus" },
    { name: "Collections", href: "/collections" },
    { name: "Contact Us", href: "/contactus" },
  ];

  const companyLinks = [
    { name: "FAQs", href: "/#faq" },
    { name: "Join as a farmer", href: "/farmersignup" },
    { name: "Join as a buyer", href: "/buyersignup" },
    { name: "Sign in", href: "/role" },
  ];

  return (
    <footer className='bg-[#1C1A1A] text-white relative overflow-hidden font-[Poppins]'>
      {/* Background Subtle Accent Glow */}
      <div className='absolute top-0 right-1/4 w-96 h-96 bg-[#3D8236]/10 rounded-full blur-[120px] pointer-events-none' />

      <motion.div
        variants={footerContainerVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: "-50px" }}
        className='max-w-[1440px] mx-auto px-6 md:px-12 2xl:px-[95px] pt-16 lg:pt-20 pb-12 relative z-10'
      >
        {/* Main Footer Content Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10'>
          {/* Brand & Description Column (Spans 5 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className='lg:col-span-6 flex flex-col gap-6'
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className='inline-block origin-left'
            >
              <img
                src={Vector}
                alt='Fwan Logo'
                className='h-10 w-auto object-contain'
              />
            </motion.div>

            <p className='text-white/70 text-[14px] md:text-[16px] leading-[170%] max-w-md font-inter'>
              Connecting farmers and families directly, supporting local
              agriculture, and enjoying healthier, fresh food straight from the
              source.
            </p>
          </motion.div>

          {/* Quick Links Column (Spans 2 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className='lg:col-span-3 flex flex-col gap-4'
          >
            <h3 className='text-white font-semibold text-[18px] lg:text-[20px] tracking-wide relative inline-block'>
              Explore
            </h3>
            <ul className='flex flex-col gap-3'>
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className='text-white/70 hover:text-white text-[14px] lg:text-[16px] transition-all duration-300 flex items-center gap-1 group'
                  >
                    <span className='group-hover:translate-x-1 transition-transform duration-300'>
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Column (Spans 2 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className='lg:col-span-3 flex flex-col gap-4'
          >
            <h3 className='text-white font-semibold text-[18px] lg:text-[20px] tracking-wide'>
              Get started
            </h3>
            <ul className='flex flex-col gap-3'>
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className='text-white/70 hover:text-white text-[14px] lg:text-[16px] transition-all duration-300 flex items-center gap-1 group'
                  >
                    <span className='group-hover:translate-x-1 transition-transform duration-300'>
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar / Copyright */}
        <motion.div
          variants={itemVariants}
          className='pt-8 flex flex-col sm:flex-row items-center justify-between text-white/70 text-[13px] md:text-[14px] gap-4'
        >
          <p>© {currentYear} Fwan Inc. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
