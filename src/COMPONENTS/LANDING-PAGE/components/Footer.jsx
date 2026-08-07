import React from "react";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";
import { Icon } from "@iconify/react";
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

  const socialLinks = [
    {
      icon: FaInstagram,
      href: "#",
      label: "Instagram",
      color: "hover:text-pink-500 hover:border-pink-500/40",
    },
    {
      icon: FaTwitter,
      href: "#",
      label: "Twitter",
      color: "hover:text-sky-400 hover:border-sky-400/40",
    },
    {
      icon: FaLinkedinIn,
      href: "#",
      label: "LinkedIn",
      color: "hover:text-blue-500 hover:border-blue-500/40",
    },
    {
      icon: FaFacebookF,
      href: "#",
      label: "Facebook",
      color: "hover:text-blue-600 hover:border-blue-600/40",
    },
  ];

  const exploreLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/aboutus" },
    { name: "Collections", href: "/collections" },
    { name: "Contact Us", href: "/contactus" },
  ];

  const companyLinks = [
    { name: "FAQs", href: "#" },
    { name: "Support Center", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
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
            className='lg:col-span-5 flex flex-col gap-6'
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

            {/* Social Icons with Pill Containers */}
            <div className='flex items-center gap-3 pt-2'>
              {socialLinks.map((social, idx) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 transition-all duration-300 ${social.color}`}
                  >
                    <IconComponent className='w-5 h-5' />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links Column (Spans 2 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className='lg:col-span-2 flex flex-col gap-4'
          >
            <h3 className='text-white font-semibold text-[18px] lg:text-[20px] tracking-wide relative inline-block'>
              Explore
            </h3>
            <ul className='flex flex-col gap-3'>
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className='text-white/70 hover:text-[#3D8236] text-[14px] lg:text-[16px] transition-all duration-300 flex items-center gap-1 group'
                  >
                    <span className='group-hover:translate-x-1 transition-transform duration-300'>
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Column (Spans 2 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className='lg:col-span-2 flex flex-col gap-4'
          >
            <h3 className='text-white font-semibold text-[18px] lg:text-[20px] tracking-wide'>
              Company
            </h3>
            <ul className='flex flex-col gap-3'>
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className='text-white/70 hover:text-[#3D8236] text-[14px] lg:text-[16px] transition-all duration-300 flex items-center gap-1 group'
                  >
                    <span className='group-hover:translate-x-1 transition-transform duration-300'>
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter Column (Spans 3 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className='lg:col-span-3 flex flex-col gap-4'
          >
            <h3 className='text-white font-semibold text-[18px] lg:text-[20px] tracking-wide'>
              Stay Updated
            </h3>
            <p className='text-white/70 text-[13px] lg:text-[14px] font-inter'>
              Subscribe to get updates on seasonal harvests, discount offers,
              and fresh produce arrivals.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className='flex flex-col gap-2.5 mt-1'
            >
              <div className='relative flex items-center'>
                <input
                  type='email'
                  placeholder='Enter your email'
                  className='w-full bg-white/5 border border-white/15 rounded-[14px] px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#3D8236] focus:ring-1 focus:ring-[#3D8236] transition-all duration-300'
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type='submit'
                  aria-label='Subscribe'
                  className='absolute right-1.5 bg-[#3D8236] text-white p-2.5 rounded-[10px] hover:bg-[#2c7125] transition-colors'
                >
                  <Icon icon='tabler:arrow-right' width={18} height={18} />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar / Copyright */}
        <motion.div
          variants={itemVariants}
          className='pt-8 flex flex-col sm:flex-row items-center justify-between text-white/50 text-[13px] md:text-[14px] gap-4'
        >
          <p>© {currentYear} Fwan Inc. All rights reserved.</p>

          <div className='flex gap-6 text-white/50 text-[13px]'>
            <a href='#' className='hover:text-white transition-colors'>
              Privacy
            </a>
            <a href='#' className='hover:text-white transition-colors'>
              Terms
            </a>
            <a href='#' className='hover:text-white transition-colors'>
              Cookies
            </a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
