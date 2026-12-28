import AppShell from "./AppShell";

const items = [
  { path: "/buyersoverview", label: "Market", icon: "lucide:shopping-bag" },
  { path: "/buyerscart", label: "Cart", icon: "solar:clipboard-outline" },
  { path: "/buyerstracking", label: "Tracking", icon: "lucide:truck" },
  { path: "/buyershistory", label: "History", icon: "lucide:clock" },
  { path: "/buyersprofile", label: "Profile", icon: "lucide:user" },
];

const BuyersSidebarLayout = () => (
  <AppShell items={items} accountLabel='Buyer' profilePath='/buyersprofile' notificationsPath='/buyersnotifications' />
);

export default BuyersSidebarLayout;
