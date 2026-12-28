import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "../../../assets/img/fwan.png";
import { useAuth } from "../../../context/HybridAuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Collections", path: "/collections" },
  { name: "About us", path: "/aboutus" },
  { name: "Contact us", path: "/contactus" },
];

const dashboards = { buyer: "/buyersoverview", farmer: "/farmersoverview", admin: "/adminoverview" };

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, role } = useAuth();
  const account = user && dashboards[role]
    ? { to: dashboards[role], text: "My dashboard" }
    : { to: "/role", text: "Join or sign in" };
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white'>
      <nav className='shell flex h-16 items-center justify-between lg:h-20' aria-label='Main'>
        <Link to='/' onClick={closeMenu}>
          <img src={Logo} alt='Fwan home' className='h-9 w-auto lg:h-11' />
        </Link>

        <ul className='hidden items-center gap-9 lg:flex'>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end
                className={({ isActive }) =>
                  `flex h-20 items-center border-b-3 pt-[3px] font-medium transition-colors ${
                    isActive ? "border-brand text-brand-dark" : "border-transparent text-gray-700 hover:text-brand"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to={account.to} className='btn-primary hidden lg:inline-flex'>
          {account.text}
        </Link>

        <button
          type='button'
          className='-mr-2 flex h-11 w-11 items-center justify-center rounded-xl text-ink lg:hidden'
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <Icon icon={menuOpen ? "lucide:x" : "lucide:menu"} width={28} height={28} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className='overflow-hidden border-t border-gray-100 bg-white shadow-xl lg:hidden'
          >
            <div className='shell pb-6 pt-2'>
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex min-h-14 items-center border-b border-gray-100 text-lg font-medium ${
                      isActive ? "text-brand" : "text-ink"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link to={account.to} onClick={closeMenu} className='btn-primary mt-5 w-full'>
                {account.text}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
