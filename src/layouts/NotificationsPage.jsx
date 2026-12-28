import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import PageLoader from "../COMPONENTS/GENERAL-UTILITY/PageLoader";
import { useAuth } from "../context/HybridAuthContext";
import { toDate } from "../services/api";
import { api, subscribeLiveData } from "../services/dataService";

const icons = {
  welcome: "mdi:hand-wave",
  new_offer: "mdi:handshake",
  offer_update: "mdi:currency-usd",
  listing_update: "mdi:package-variant",
  profile_update: "mdi:account-cog",
  security: "mdi:shield-account",
};

const formatTime = (notification) =>
  toDate(notification.timestamp || notification.createdAt)?.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

const NotificationsPage = ({ listingPath, offerPath }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.uid) return undefined;
    return subscribeLiveData({
      area: "notifications",
      args: [{ limit: 30 }],
      onChange: (result, error) => {
        setLoading(false);
        setFailed(Boolean(error));
        if (!error) setNotifications(Array.isArray(result) ? result : result?.data || []);
      },
    });
  }, [user?.uid]);

  const markAllAsRead = async () => {
    await api.notifications.readAll();
    setNotifications((items) => items.map((item) => ({ ...item, read: true })));
  };

  const open = (notification) => {
    if (!notification.read) {
      api.notifications.read(notification.id).catch((error) => console.error("Could not mark as read:", error));
      setNotifications((items) => items.map((item) => (item.id === notification.id ? { ...item, read: true } : item)));
    }
    if (notification.metadata?.offerId) navigate(offerPath);
    else if (notification.metadata?.listingId) navigate(listingPath);
  };

  if (loading) return <PageLoader label='Loading notifications…' />;

  return (
    <div className='mx-auto max-w-3xl'>
      <div className='mb-6 flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-[28px] font-bold leading-tight md:text-4xl'>Notifications</h1>
        {notifications.some((item) => !item.read) && (
          <button type='button' onClick={markAllAsRead} className='btn-outline px-4 text-sm'>Mark all as read</button>
        )}
      </div>

      {failed && <p role='alert' className='mb-4 text-red-700'>We couldn’t load your notifications. Try again shortly.</p>}

      {notifications.length === 0 && !failed ? (
        <div className='rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center'>
          <Icon icon='lucide:bell' width={44} height={44} className='mx-auto text-brand' />
          <p className='mt-4 text-lg font-semibold'>No notifications yet</p>
          <p className='mt-1 text-gray-600'>We’ll tell you here when something happens with your offers.</p>
        </div>
      ) : (
        <ul className='divide-y divide-gray-200 overflow-hidden rounded-3xl border border-gray-200 bg-white empty:hidden'>
          {notifications.map((item) => (
            <li key={item.id}>
              <button
                type='button'
                onClick={() => open(item)}
                className={`flex w-full items-start gap-4 p-4 text-left hover:bg-gray-50 sm:p-5 ${item.read ? "" : "bg-brand-soft"}`}
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${item.read ? "bg-gray-100 text-gray-600" : "bg-brand text-white"}`}>
                  <Icon icon={icons[item.type] || "mdi:bell"} width={22} height={22} />
                </span>
                <span className='min-w-0'>
                  <span className={`block ${item.read ? "text-gray-700" : "font-semibold"}`}>{item.message}</span>
                  <span className='mt-0.5 block text-sm text-gray-600'>{formatTime(item)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationsPage;
