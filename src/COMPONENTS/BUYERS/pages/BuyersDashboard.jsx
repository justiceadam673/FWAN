import { useEffect, useState } from "react";
import StatCard from "../../GENERAL-UTILITY/StatCard";
import { ListingBrowserResults, ListingFilters } from "../../LANDING-PAGE/utility/ListingBrowser";
import { useListingBrowser } from "../../../services/useListings";
import { useAuth } from "../../../context/HybridAuthContext";
import { subscribeLiveData } from "../../../services/dataService";

const BuyersDashboard = () => {
  const { currentUser } = useAuth();
  const browser = useListingBrowser();
  const [totalOffers, setTotalOffers] = useState(0);
  const [pendingDeliveries, setPendingDeliveries] = useState(0);
  const [pendingPayment, setPendingPayment] = useState(0);
  const [totalAmountSpent, setTotalAmountSpent] = useState(0);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const unsubscribe = subscribeLiveData({ area: "offers", onChange: (offersData) => {
      if (!Array.isArray(offersData)) return;
      // Calculate totals
      const total = offersData.length;

      // Pending Deliveries: Count of paid products (status: "Paid")
      const pendingDeliveriesCount = offersData.filter(
        (offer) => offer.status === "Paid"
      ).length;

      // Pending Payments: Count of accepted offers (status: "Accepted")
      const pendingPaymentCount = offersData.filter(
        (offer) => offer.status === "Accepted"
      ).length;

      // Total Amount Spent: Sum of totalValue for paid products (status: "Paid")
      const totalSpent = offersData
        .filter((offer) => offer.status === "Paid")
        .reduce((sum, offer) => sum + (parseFloat(offer.totalValue) || 0), 0);

      setTotalOffers(total);
      setPendingDeliveries(pendingDeliveriesCount);
      setPendingPayment(pendingPaymentCount);
      setTotalAmountSpent(totalSpent);
    } });

    return () => unsubscribe();
  }, [currentUser?.uid]);

  return (
    <div className="space-y-10">
      <section aria-label="Your orders at a glance" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <StatCard label="Offers made" value={totalOffers} icon="mdi:handshake" />
        <StatCard label="Waiting for payment" value={pendingPayment} icon="lucide:credit-card" />
        <StatCard label="On the way" value={pendingDeliveries} icon="lucide:truck" />
        <StatCard label="Total spent" value={`₦${totalAmountSpent.toLocaleString("en-NG")}`} icon="mdi:wallet-outline" highlight />
      </section>

      <section>
        <h1 className="mb-5 text-[28px] font-bold leading-tight md:text-4xl">What’s on the market</h1>
        <ListingFilters browser={browser} />
        <div className="mt-4">
          <ListingBrowserResults browser={browser} />
        </div>
      </section>
    </div>
  );
};

export default BuyersDashboard;
