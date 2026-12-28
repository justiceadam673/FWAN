import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Logo from "../../../assets/img/fwan.png";
import { useAuth } from "../../../context/HybridAuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Collections", path: "/collections" },
  { name: "About us", path: "/aboutus" },
  { name: "Contact us", path: "/contactus" },
];

const dashboards = { buyer: "/buyersoverview", farmer: "/farmersoverview", admin: "/adminoverview" };
const pill = { type: "spring", stiffness: 400, damping: 32 };

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(null);
  const { pathname } = useLocation();
  const { user, role } = useAuth();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const account = user && dashboards[role]
    ? { to: dashboards[role], text: "My dashboard" }
    : { to: "/role", text: "Join or sign in" };
  const closeMenu = () => setMenuOpen(false);
  const marked = hovered ?? pathname;

  // Out of the way on the way down, back as soon as you scroll up.
  useMotionValueEvent(scrollY, "change", (current) => {
    const change = current - (scrollY.getPrevious() ?? 0);
    if (Math.abs(change) > 4) setHidden(change > 0 && current > 240);
  });

  return (
    <motion.header
      initial={{ y: -110 }}
      animate={{ y: hidden && !menuOpen ? -110 : 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onFocus={() => setHidden(false)}
      className='fixed inset-x-0 top-3 z-50 px-3 md:px-8'
    >
      <nav className='relative mx-auto max-w-[1260px] overflow-hidden rounded-[2rem] bg-white shadow-lg' aria-label='Main'>
        <div className='flex h-16 items-center justify-between pl-5 pr-2.5 lg:h-18 lg:pl-7'>
          <Link to='/' onClick={closeMenu}>
            <img src={Logo} alt='Fwan home' className='h-9 w-auto lg:h-10' />
          </Link>

          <ul className='hidden items-center lg:flex' onMouseLeave={() => setHovered(null)}>
            {navLinks.map((link) => (
              <li key={link.path} onMouseEnter={() => setHovered(link.path)}>
                <NavLink to={link.path} end className='relative isolate flex h-12 items-center px-5 text-[17px] font-semibold'>
                  {marked === link.path && <motion.span layoutId='nav-pill' transition={pill} className='absolute inset-0 -z-10 rounded-full bg-zest' />}
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link to={account.to} className='btn-primary hidden lg:inline-flex'>{account.text}</Link>

          <button
            type='button'
            className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 lg:hidden ${menuOpen ? "bg-tomato" : "bg-zest"}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className={`absolute h-[3px] w-5 rounded-full bg-ink transition duration-300 ${menuOpen ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-[3px] w-5 rounded-full bg-ink transition duration-300 ${menuOpen ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className='overflow-hidden lg:hidden'
            >
              <motion.div initial='hidden' animate='shown' transition={{ staggerChildren: 0.06, delayChildren: 0.08 }} className='px-5 pb-5 pt-3'>
                {navLinks.map((link) => (
                  <motion.div key={link.path} variants={{ hidden: { opacity: 0, x: -30 }, shown: { opacity: 1, x: 0 } }}>
                    <NavLink
                      to={link.path}
                      end
                      onClick={closeMenu}
                      className={({ isActive }) => `flex min-h-15 items-center font-display text-[26px] font-bold tracking-tight ${isActive ? "text-tomato-dark" : ""}`}
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
                <Link to={account.to} onClick={closeMenu} className='btn-primary mt-4 min-h-14 w-full text-lg'>{account.text}</Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div aria-hidden='true' style={{ scaleX: progress }} className='absolute inset-x-0 bottom-0 h-1 origin-left bg-tomato' />
      </nav>
    </motion.header>
  );
};

export default NavBar;
