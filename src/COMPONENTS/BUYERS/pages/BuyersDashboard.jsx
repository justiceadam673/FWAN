import { Icon } from "@iconify/react";
import React, { useEffect, useState } from "react";
import BuyersDashBoardCard from "../components/BuyersDashBoardCard";
import { useLocation, useNavigate } from "react-router-dom";
import BuyersCollection from "../modals/BuyersCollection";
import { useAuth } from "../../../context/HybridAuthContext";
import { subscribeLiveData } from "../../../services/dataService";
import { motion } from "framer-motion";

const BuyersDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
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

  // Framer Motion Stagger Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mx-auto space-y-8 font-[Poppins]"
    >
      {/* Metric Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <motion.div variants={itemVariants}>
          <BuyersDashBoardCard
            cardNumber={totalOffers}
            cardText={"Total Offers"}
            icon={"rivet-icons:clipboard"}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <BuyersDashBoardCard
            cardNumber={pendingDeliveries}
            cardText={"Pending Deliveries"}
            icon={"game-icons:sell-card"}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <BuyersDashBoardCard
            cardNumber={pendingPayment}
            cardText={"Pending Payments"}
            icon={"uiw:loading"}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <BuyersDashBoardCard
            nairaSIgn={"₦"}
            cardNumber={totalAmountSpent.toLocaleString("en-NG")}
            cardText={"Total Amount Spent"}
            icon={"mingcute:wallet-fill"}
          />
        </motion.div>
      </section>

      {/* Collections Section Container */}
      <motion.section
        variants={itemVariants}
        className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Marketplace Collections</h2>
            <p className="text-xs text-gray-500 font-inter mt-0.5">
              Browse available farm produce and place orders directly with verified growers.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#3D8236] bg-[#3D8236]/10 px-3 py-1.5 rounded-full">
            Active Catalog
          </span>
        </div>

        <div className="w-full">
          <BuyersCollection />
        </div>
      </motion.section>
    </motion.main>
  );
};

export default BuyersDashboard;