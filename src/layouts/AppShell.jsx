import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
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
    <span aria-hidden='true' className='flex h-11 w-11 items-center justify-center rounded-full bg-maize text-lg font-semibold text-ink'>
      {name[0].toUpperCase()}
    </span>
  );
};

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

  const tabClass = "flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-xs font-medium";

  return (
    <div className='min-h-screen bg-canvas lg:pl-64'>
      <aside className='fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-deep px-4 py-6 text-white lg:flex'>
        <Link to='/' className='px-3'>
          <img src={logo} alt='Fwan home' className='h-11 w-auto brightness-0 invert' />
        </Link>
        <nav aria-label='Account' className='mt-10 space-y-1'>
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex min-h-12 items-center gap-3 rounded-xl px-3 font-medium transition-colors ${
                  isActive ? "bg-maize text-ink" : "text-white/85 hover:bg-deep-raised hover:text-white"
                }`
              }
            >
              <Icon icon={item.icon} width={22} height={22} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type='button'
          onClick={() => setConfirmSignOut(true)}
          className='mt-auto flex min-h-12 items-center gap-3 rounded-xl px-3 font-medium text-white/85 transition-colors hover:bg-deep-raised hover:text-white'
        >
          <Icon icon='lucide:log-out' width={22} height={22} />
          Sign out
        </button>
      </aside>

      <header className='sticky top-0 z-20 border-b border-gray-200 bg-white'>
        <div className='mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8 lg:h-20'>
          <Link to='/' className='lg:hidden'>
            <img src={logo} alt='Fwan home' className='h-9 w-auto' />
          </Link>
          <p className='hidden text-lg font-semibold lg:block'>Hello, {firstName}</p>
          <div className='flex items-center gap-2 sm:gap-4'>
            <BackendStatusBadge />
            <Link
              to={notificationsPath}
              aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
              className='relative flex h-11 w-11 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100'
            >
              <Icon icon='lucide:bell' width={24} height={24} />
              {unread > 0 && (
                <span className='absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-semibold text-white'>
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

      <main className='mx-auto max-w-7xl px-4 pb-28 pt-6 md:px-8 lg:pb-12 lg:pt-8'>
        <Outlet />
      </main>

      <nav aria-label='Account' className='fixed inset-x-0 bottom-0 z-30 flex border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden'>
        {items.slice(0, 4).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMoreOpen(false)}
            className={({ isActive }) => `${tabClass} ${isActive ? "text-brand" : "text-gray-600"}`}
          >
            <Icon icon={item.icon} width={24} height={24} />
            {item.label}
          </NavLink>
        ))}
        <button type='button' aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)} className={`${tabClass} text-gray-600`}>
          <Icon icon={moreOpen ? "lucide:x" : "lucide:menu"} width={24} height={24} />
          More
        </button>
      </nav>

      {moreOpen && (
        <>
          <button type='button' aria-label='Close menu' onClick={() => setMoreOpen(false)} className='fixed inset-0 z-20 bg-black/50 lg:hidden' />
          <div className='fixed inset-x-0 bottom-16 z-20 rounded-t-3xl bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:hidden'>
            {items.slice(4).map((item) => (
              <NavLink key={item.path} to={item.path} onClick={() => setMoreOpen(false)} className='flex min-h-14 items-center gap-4 rounded-xl px-3 text-lg font-medium'>
                <Icon icon={item.icon} width={24} height={24} className='text-brand' />
                {item.label}
              </NavLink>
            ))}
            <button
              type='button'
              onClick={() => { setMoreOpen(false); setConfirmSignOut(true); }}
              className='flex min-h-14 w-full items-center gap-4 rounded-xl px-3 text-lg font-medium text-red-700'
            >
              <Icon icon='lucide:log-out' width={24} height={24} />
              Sign out
            </button>
          </div>
        </>
      )}

      {confirmSignOut && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4'>
          <div role='dialog' aria-modal='true' aria-labelledby='sign-out-title' className='w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl'>
            <h2 id='sign-out-title' className='text-2xl font-bold'>Sign out of Fwan?</h2>
            <div className='mt-6 flex gap-3'>
              <button type='button' onClick={() => setConfirmSignOut(false)} className='btn-outline flex-1 px-3'>Stay</button>
              <button type='button' onClick={handleSignOut} className='btn-primary flex-1 px-3'>Sign out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppShell;
