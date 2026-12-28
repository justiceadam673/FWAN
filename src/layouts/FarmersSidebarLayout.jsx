import AppShell from "./AppShell";

const items = [
  { path: "/farmersoverview", label: "Overview", icon: "mage:dashboard-2" },
  { path: "/farmerslisting", label: "Listings", icon: "lucide:leaf" },
  { path: "/farmersoffers", label: "Offers", icon: "tabler:message" },
  { path: "/farmerstracking", label: "Tracking", icon: "lucide:truck" },
  { path: "/farmershistory", label: "History", icon: "lucide:clock" },
  { path: "/farmersprofile", label: "Profile", icon: "lucide:user" },
];

const FarmersSidebarLayout = () => (
  <AppShell items={items} accountLabel='Farmer' profilePath='/farmersprofile' notificationsPath='/farmersnotifications' />
);

export default FarmersSidebarLayout;
