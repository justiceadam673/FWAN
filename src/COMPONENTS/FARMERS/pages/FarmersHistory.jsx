import React, { useEffect, useState } from "react";
import { useAuth } from "../../../context/HybridAuthContext";
import { subscribeLiveData } from "../../../services/dataService";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const FarmersHistory = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const navigate = useNavigate();
  const { currentUser: user } = useAuth();

  useEffect(() => {
    if (!user?.uid) return;

    setLoading(true);
    const unsubscribe = subscribeLiveData({ area: "offers", onChange: (offersData, subscriptionError) => {
      if (subscriptionError) {
        setError(subscriptionError.message);
        setLoading(false);
        return;
      }
      if (!Array.isArray(offersData)) return;
      const fetchedOffers = offersData
        .filter((offer) => ["Paid", "Completed"].includes(offer.status))
        .map((offer) => {
          const parsedDate = offer.date
            ? new Date(offer.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
            : "N/A";
          return {
            ...offer,
            displayDate: parsedDate,
            formattedOrderId: `OID-${String(offer.id).substring(0, 5).toUpperCase()}`,
            deliveryStatus: offer.deliveryStatus || "In Transit",
          };
        });
        setOffers(fetchedOffers);
        setError(null);
        setLoading(false);
    } });

    return () => unsubscribe();
  }, [user?.uid]);

  // Filtered Orders Logic
  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      (offer.product || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (offer.buyerName || offer.buyerEmail || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (offer.formattedOrderId || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      offer.deliveryStatus.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3 font-[Poppins]">
        <Icon icon="svg-spinners:180-ring-with-bg" className="text-[#3D8236] w-10 h-10" />
        <p className="text-gray-500 font-medium text-xs animate-pulse">
          Fetching paid order history...
        </p>
      </div>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto space-y-6 font-[Poppins] p-4 md:p-8">
      
      {/* Header Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Paid Order History</h1>
          <p className="text-xs text-gray-500 font-inter mt-0.5">
            Review completed buyer payments and dispatch transit statuses.
          </p>
        </div>

        {/* Search & Filter Inputs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          
          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <Icon
              icon="ri:search-line"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              width={18}
              height={18}
            />
            <input
              type="text"
              placeholder="Search product, buyer, or OID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all"
            />
          </div>

          {/* Status Filter Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-gray-700 focus:outline-none focus:border-[#3D8236] transition-all"
          >
            <option value="All">All Statuses</option>
            <option value="In Transit">In Transit</option>
            <option value="Processing">Processing</option>
            <option value="Delivered">Delivered</option>
          </select>

        </div>
      </div>

      {/* Main Order Content */}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        {filteredOffers.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <Icon icon="lucide:package-open" className="mx-auto w-12 h-12 text-gray-300 mb-3" />
            <h3 className="text-gray-800 font-semibold text-base">No paid orders found</h3>
            <p className="text-gray-400 text-xs mt-1">
              {searchTerm || statusFilter !== "All"
                ? "No order records match your current filters."
                : "You have not received any completed payments yet."}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile View (Animated Cards) */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence>
                {filteredOffers.map((offer) => (
                  <motion.div
                    key={offer.id}
                    variants={itemVariants}
                    layout
                    whileHover={{ y: -2 }}
                    className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between gap-4"
                  >
                    {/* Header */}
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="inline-block bg-[#3D8236]/10 text-[#3D8236] font-bold text-[11px] px-2.5 py-1 rounded-full mb-1">
                          {offer.formattedOrderId}
                        </span>
                        <h3 className="font-bold text-gray-900 text-base">
                          {offer.product || "Farm Produce"}
                        </h3>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                        {offer.deliveryStatus}
                      </span>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-gray-100">
                      <div>
                        <p className="text-gray-400">Buyer Name</p>
                        <p className="font-semibold text-gray-800 mt-0.5 truncate">
                          {offer.buyerName || (offer.buyerEmail || "Buyer").split("@")[0]}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Quantity</p>
                        <p className="font-semibold text-gray-800 mt-0.5">{offer.quantity} kg</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Total Revenue</p>
                        <p className="font-bold text-[#3D8236] mt-0.5">
                          ₦{parseFloat(offer.totalValue || 0).toLocaleString("en-NG")}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Payment Date</p>
                        <p className="font-medium text-gray-700 mt-0.5">{offer.displayDate}</p>
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => navigate(`/farmerstracking/${offer.id}`)}
                      className="w-full flex items-center justify-center gap-2 bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs py-3 rounded-2xl shadow-md shadow-[#3D8236]/20 transition-all"
                    >
                      <Icon icon="mdi:truck-delivery-outline" width={18} height={18} />
                      <span>View Delivery</span>
                    </motion.button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Desktop View (Table) */}
            <div className="hidden lg:block bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-gray-500 font-semibold border-b border-gray-100 uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-4 pl-6">Order ID</th>
                      <th className="p-4">Product</th>
                      <th className="p-4">Buyer</th>
                      <th className="p-4">Quantity</th>
                      <th className="p-4">Total Price</th>
                      <th className="p-4">Payment Date</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 pr-6">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <AnimatePresence>
                      {filteredOffers.map((offer) => (
                        <motion.tr
                          key={offer.id}
                          variants={itemVariants}
                          whileHover={{ backgroundColor: "#F8FAFC" }}
                          className="transition-colors"
                        >
                          <td className="p-4 pl-6">
                            <span className="bg-[#3D8236]/10 text-[#3D8236] font-bold text-xs px-3 py-1 rounded-full border border-[#3D8236]/20">
                              {offer.formattedOrderId}
                            </span>
                          </td>

                          <td className="p-4 font-bold text-gray-900">{offer.product}</td>

                          <td className="p-4 text-xs font-semibold text-gray-700">
                            {offer.buyerName || (offer.buyerEmail || "Buyer").split("@")[0]}
                          </td>

                          <td className="p-4 text-xs font-semibold text-gray-700">
                            {offer.quantity} kg
                          </td>

                          <td className="p-4 text-sm font-bold text-[#3D8236]">
                            ₦{parseFloat(offer.totalValue || 0).toLocaleString("en-NG")}
                          </td>

                          <td className="p-4 text-xs text-gray-500 font-inter">
                            {offer.displayDate}
                          </td>

                          <td className="p-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                              {offer.deliveryStatus}
                            </span>
                          </td>

                          <td className="p-4 pr-6">
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => navigate(`/farmerstracking/${offer.id}`)}
                              className="flex items-center gap-1.5 bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-md shadow-[#3D8236]/20 transition-all"
                            >
                              <Icon icon="mdi:truck-delivery-outline" width={16} height={16} />
                              <span>View Delivery</span>
                            </motion.button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </motion.div>

    </main>
  );
};

export default FarmersHistory;