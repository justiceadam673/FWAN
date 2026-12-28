import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../../../assets/img/fwan.png";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "About Us", path: "/aboutus" },
    { name: "Contact Us", path: "/contactus" },
  ];

  // Animation variants for mobile drawer items
  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        when: "afterChildren",
      },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        when: "beforeChildren",
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, y: -10 },
    open: { opacity: 1, y: 0 },
  };

  return (
    <header className='bg-white/95 backdrop-blur-md border-b border-b-black/10 fixed w-full top-0 left-0 z-50 transition-all duration-300 shadow-sm'>
      <nav className='flex justify-between items-center max-w-[1440px] mx-auto h-[64px] lg:h-[80px] px-6 lg:px-12 2xl:px-[95px]'>
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className='cursor-pointer'
        >
          <NavLink to='/'>
            <img
              src={Logo}
              alt='Fwan home'
              className='h-[32px] md:h-[48px] w-auto object-contain'
            />
          </NavLink>
        </motion.div>

        {/* Desktop Navigation */}
        <ul className='hidden lg:flex items-center space-x-10 text-[18px] font-medium'>
          {navLinks.map((link, idx) => (
            <li key={idx} className='relative py-2 poppins-regular'>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `cursor-pointer transition-colors duration-300 text-[18px] ${
                    isActive
                      ? "text-[#3D8236] poppins-semibold"
                      : "text-black hover:text-[#3D8236]"
                  }`
                }
              >
                {({ isActive }) => (
                  <span className='relative py-1'>
                    {link.name}
                    {/* Animated Underline */}
                    {isActive && (
                      <motion.div
                        layoutId='activeUnderline'
                        className='absolute bottom-0 left-0 right-0 h-[3px] bg-[#3D8236] rounded-full'
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA Button */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className='hidden lg:block'
        >
          <NavLink
            to='/role'
            className='px-6 h-[48px] flex items-center justify-center rounded-[20px] text-white bg-[#3D8236] text-[18px] font-medium shadow-md hover:bg-[#2c7125] hover:shadow-lg transition-all duration-300'
          >
            Join or sign in
          </NavLink>
        </motion.div>

        {/* Mobile Menu Toggle Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className='lg:hidden text-3xl text-black p-2 -mr-2'
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode='wait' initial={false}>
            {menuOpen ? (
              <motion.div
                key='close'
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Icon icon={"uil:times"} />
              </motion.div>
            ) : (
              <motion.div
                key='hamburger'
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Icon icon='pajamas:hamburger' />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial='closed'
            animate='open'
            exit='closed'
            variants={menuVariants}
            className='lg:hidden bg-white/98 backdrop-blur-md w-full border-b border-gray-100 shadow-xl overflow-hidden px-6 py-6 space-y-4'
          >
            {navLinks.map((link, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <NavLink
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 text-[18px] font-medium transition-colors ${
                      isActive
                        ? "text-[#3D8236] font-semibold pl-2 border-l-4 border-[#3D8236]"
                        : "text-black hover:text-[#3D8236]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}

            {/* Mobile CTA */}
            <motion.div variants={itemVariants} className='pt-2'>
              <NavLink
                to='/role'
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block w-full py-3 text-center text-[18px] font-medium rounded-[12px] shadow-sm transition-all duration-300 ${
                    isActive
                      ? "bg-[#3D8236] text-white"
                      : "bg-[#3D8236] text-white hover:bg-[#2c7125]"
                  }`
                }
              >
                Join or sign in
              </NavLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
