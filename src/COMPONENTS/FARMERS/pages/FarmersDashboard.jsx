import React, { useEffect, useState } from "react";
import FarmersDashBoardCard from "../components/FarmersDashBoardCard";
import RevenueChart from "../data/RevenueChart";
import { useLocation, useNavigate } from "react-router-dom";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../../../FireBaseConfig";
import { useAuth } from "../../../context/AuthContext";
import { motion } from "framer-motion";

const FarmersDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [listingsCount, setListingsCount] = useState(0);
  const [currentOffers, setCurrentOffers] = useState(0);
  const [pendingPayment, setPendingPayment] = useState(0);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    if (!currentUser?.uid) return;

    // Fetch farmer's listings count
    const listingsQuery = query(
      collection(db, "farmers_listings"),
      where("userId", "==", currentUser.uid)
    );
    const listingsUnsubscribe = onSnapshot(listingsQuery, (snapshot) => {
      setListingsCount(snapshot.size);
    });

    // Fetch offers data
    const offersQuery = query(
      collection(db, "offers"),
      where("farmerId", "==", currentUser.uid)
    );
    const offersUnsubscribe = onSnapshot(offersQuery, (snapshot) => {
      const offersData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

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
    });

    return () => {
      listingsUnsubscribe();
      offersUnsubscribe();
    };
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
          <FarmersDashBoardCard
            cardNumber={listingsCount}
            cardText={"Listings"}
            icon={"rivet-icons:clipboard"}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <FarmersDashBoardCard
            cardNumber={currentOffers}
            cardText={"Current Offers"}
            icon={"game-icons:sell-card"}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <FarmersDashBoardCard
            cardNumber={pendingPayment}
            cardText={"Pending Payment"}
            icon={"uiw:loading"}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <FarmersDashBoardCard
            nairaSIgn={"₦"}
            cardNumber={revenue.toLocaleString("en-NG")}
            cardText={"Revenue"}
            icon={"mingcute:wallet-fill"}
          />
        </motion.div>
      </section>

      {/* Analytics & Revenue Chart Container */}
      <motion.section
        variants={itemVariants}
        className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Revenue Analytics</h2>
            <p className="text-xs text-gray-500 font-inter mt-0.5">
              Track real-time earnings and sales history over time.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#3D8236] bg-[#3D8236]/10 px-3 py-1.5 rounded-full">
            Live Stream
          </span>
        </div>

        <div className="w-full min-h-[320px]">
          <RevenueChart farmerId={currentUser?.uid} />
        </div>
      </motion.section>
    </motion.main>
  );
};

export default FarmersDashboard;