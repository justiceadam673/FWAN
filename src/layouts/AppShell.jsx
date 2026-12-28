import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/HybridAuthContext";
import { subscribeLiveData } from "../services/dataService";
import BackendStatusBadge from "../COMPONENTS/BackendStatusBadge";
import logo from "../assets/img/fwan.png";

const Avatar = ({ user }) => {
  const [failed, setFailed] = useState(false);
  const name = user?.displayName || user?.name || user?.email || "?";
  if (user?.photoURL && !failed) {
    return <img src={user.photoURL} alt='' onError={() => setFailed(true)} className='h-11 w-11 rounded-full object-cover' />;
  }
  return (
    <span aria-hidden='true' className='flex h-11 w-11 items-center justify-center rounded-full bg-zest text-lg font-semibold text-ink'>
      {name[0].toUpperCase()}
    </span>
  );
};

const pill = { type: "spring", stiffness: 420, damping: 34 };

/**
 * Frame around the signed-in buyer and farmer pages: a sidebar on large
 * screens, a tab bar on phones. The first four `items` get a phone tab; the
 * rest are listed under "More".
 */
const AppShell = ({ items, profilePath, notificationsPath, accountLabel }) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [unread, setUnread] = useState(0);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const firstName = (user?.displayName || user?.name || user?.email?.split("@")[0] || accountLabel).split(" ")[0];

  useEffect(() => {
    if (!user?.uid) return undefined;
    return subscribeLiveData({
      area: "notifications",
      args: [{ limit: 30 }],
      onChange: (result, error) => {
        if (error) return;
        const list = Array.isArray(result) ? result : result?.data || [];
        setUnread(list.filter((item) => !item.read).length);
      },
    });
  }, [user?.uid]);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("You’re signed out.");
      navigate("/role");
    } catch (error) {
      console.error("Sign-out failed:", error);
      toast.error("Couldn’t sign you out. Try again.");
    } finally {
      setConfirmSignOut(false);
    }
  };

  const tabClass = "relative isolate flex min-h-15 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors";

  return (
    <div className='min-h-screen bg-canvas lg:pl-[17.5rem]'>
      <aside className='fixed inset-y-3 left-3 z-30 hidden w-64 flex-col rounded-[2rem] bg-deep px-4 py-6 text-white lg:flex'>
        <Link to='/' className='px-3'>
          <img src={logo} alt='Fwan home' className='h-11 w-auto brightness-0 invert' />
        </Link>
        <nav aria-label='Account' className='mt-10 space-y-1'>
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative isolate flex min-h-13 items-center gap-3 rounded-full px-4 text-[17px] font-semibold transition-colors duration-300 ${
                  isActive ? "text-ink" : "text-white/85 hover:text-zest"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId='side-pill' transition={pill} className='absolute inset-0 -z-10 rounded-full bg-zest' />}
                  <Icon icon={item.icon} width={22} height={22} className='transition-transform duration-300 ease-spring group-hover:-rotate-12 group-hover:scale-120' />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button
          type='button'
          onClick={() => setConfirmSignOut(true)}
          className='mt-auto flex min-h-12 items-center gap-3 rounded-full px-4 text-[17px] font-semibold text-white/85 transition-colors hover:bg-deep-raised hover:text-white'
        >
          <Icon icon='lucide:log-out' width={22} height={22} />
          Sign out
        </button>
      </aside>

      <header className='sticky top-0 z-20 bg-canvas'>
        <div className='mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8 lg:h-20'>
          <Link to='/' className='lg:hidden'>
            <img src={logo} alt='Fwan home' className='h-9 w-auto' />
          </Link>
          <p className='hidden font-display text-xl font-bold tracking-tight lg:block'>Hello, {firstName}</p>
          <div className='flex items-center gap-2 sm:gap-4'>
            <BackendStatusBadge />
            <Link
              to={notificationsPath}
              aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
              className='relative flex h-11 w-11 items-center justify-center rounded-full bg-white transition-colors hover:bg-zest'
            >
              <Icon icon='lucide:bell' width={24} height={24} />
              {unread > 0 && (
                <span className='absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-tomato px-1 text-xs font-bold text-ink'>
                  {unread}
                </span>
              )}
            </Link>
            <Link to={profilePath} aria-label='Your profile' className='rounded-full'>
              <Avatar key={user?.photoURL} user={user} />
            </Link>
          </div>
        </div>
      </header>

      <main className='mx-auto max-w-7xl px-4 pb-32 pt-3 md:px-8 lg:pb-12 lg:pt-4'>
        <div key={pathname} className='animate-page'><Outlet /></div>
      </main>

      <nav aria-label='Account' className='fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 flex rounded-[2rem] bg-deep p-1.5 text-white shadow-2xl lg:hidden'>
        {items.slice(0, 4).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMoreOpen(false)}
            className={({ isActive }) => `${tabClass} ${isActive ? "text-ink" : "text-white/85"}`}
          >
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId='tab-pill' transition={pill} className='absolute inset-0 -z-10 rounded-[1.6rem] bg-zest' />}
                <Icon icon={item.icon} width={24} height={24} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
        <button type='button' aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)} className={`${tabClass} text-white/85`}>
          <Icon icon={moreOpen ? "lucide:x" : "lucide:menu"} width={24} height={24} />
          More
        </button>
      </nav>

      <AnimatePresence>
        {moreOpen && (
          <motion.button key='shade' type='button' aria-label='Close menu' initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMoreOpen(false)} className='fixed inset-0 z-20 bg-deep/60 lg:hidden' />
        )}
        {moreOpen && (
          <motion.div
            key='sheet'
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className='fixed inset-x-3 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-20 rounded-[2rem] bg-white p-3 lg:hidden'
          >
            {items.slice(4).map((item) => (
              <NavLink key={item.path} to={item.path} onClick={() => setMoreOpen(false)} className='flex min-h-14 items-center gap-4 rounded-full px-4 text-lg font-semibold active:bg-zest'>
                <Icon icon={item.icon} width={24} height={24} />
                {item.label}
              </NavLink>
            ))}
            <button
              type='button'
              onClick={() => { setMoreOpen(false); setConfirmSignOut(true); }}
              className='flex min-h-14 w-full items-center gap-4 rounded-full px-4 text-lg font-semibold text-tomato-dark active:bg-pink'
            >
              <Icon icon='lucide:log-out' width={24} height={24} />
              Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {confirmSignOut && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-deep/70 p-4'>
          <motion.div initial={{ opacity: 0, scale: 0.85, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 320, damping: 24 }} role='dialog' aria-modal='true' aria-labelledby='sign-out-title' className='w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl'>
            <h2 id='sign-out-title' className='text-2xl font-bold'>Sign out of Fwan?</h2>
            <div className='mt-6 flex gap-3'>
              <button type='button' onClick={() => setConfirmSignOut(false)} className='btn-outline flex-1 px-3'>Stay</button>
              <button type='button' onClick={handleSignOut} className='btn-primary flex-1 px-3'>Sign out</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AppShell;
