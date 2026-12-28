import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import StatCard from "../../GENERAL-UTILITY/StatCard";
import RevenueChart from "../data/RevenueChart";
import { useAuth } from "../../../context/HybridAuthContext";
import { subscribeLiveData } from "../../../services/dataService";

const FarmersDashboard = () => {
  const { currentUser } = useAuth();
  const [listingsCount, setListingsCount] = useState(0);
  const [currentOffers, setCurrentOffers] = useState(0);
  const [pendingPayment, setPendingPayment] = useState(0);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const listingsUnsubscribe = subscribeLiveData({ area: "listings", onChange: (listings) => {
      if (Array.isArray(listings)) setListingsCount(listings.length);
    } });
    const offersUnsubscribe = subscribeLiveData({ area: "offers", onChange: (offersData) => {
      if (!Array.isArray(offersData)) return;
      // Current Offers: Pending status
      const pendingOffers = offersData.filter(
        (offer) => offer.status === "Pending"
      ).length;

      // Pending Payment: Accepted status
      const acceptedOffers = offersData.filter(
        (offer) => offer.status === "Accepted"
      ).length;

      // Revenue: Sum of paid offers
      const totalRevenue = offersData
        .filter((offer) => offer.status === "Paid")
        .reduce((sum, offer) => sum + (parseFloat(offer.totalValue) || 0), 0);

      setCurrentOffers(pendingOffers);
      setPendingPayment(acceptedOffers);
      setRevenue(totalRevenue);
    } });

    return () => {
      listingsUnsubscribe();
      offersUnsubscribe();
    };
  }, [currentUser?.uid]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[28px] font-bold leading-tight md:text-4xl">Your farm today</h1>
        <Link to="/farmerslisting" className="btn-primary">
          <Icon icon="lucide:plus" width={20} height={20} />
          List produce
        </Link>
      </div>

      <section aria-label="Your sales at a glance" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <StatCard label="Listings" value={listingsCount} icon="lucide:leaf" />
        <StatCard label="Offers to answer" value={currentOffers} icon="mdi:handshake" />
        <StatCard label="Waiting for payment" value={pendingPayment} icon="lucide:credit-card" />
        <StatCard label="Earned" value={`₦${revenue.toLocaleString("en-NG")}`} icon="mdi:wallet-outline" highlight />
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-5 md:p-8">
        <h2 className="text-2xl font-bold">Earnings by month</h2>
        <RevenueChart farmerId={currentUser?.uid} />
      </section>
    </div>
  );
};

export default FarmersDashboard;
