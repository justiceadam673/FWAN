import React, { useEffect, useState } from "react";
import { useAuth } from "../../../context/HybridAuthContext";
import { api, subscribeLiveData } from "../../../services/dataService";
import { getBackendState, subscribe as subscribeBackend } from "../../../services/backendManager";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

const FarmersOffers = () => {
  const { currentUser: user } = useAuth();
  const navigate = useNavigate();

  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [showReviewOverlay, setShowReviewOverlay] = useState(false);
  const [showPaymentOverlay, setShowPaymentOverlay] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeProvider, setActiveProvider] = useState(getBackendState().activeProvider);

  useEffect(() => subscribeBackend((state) => setActiveProvider(state.activeProvider)), []);

  // Fetch incoming offers
  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const unsubscribe = subscribeLiveData({ area: "offers", onChange: (fetchedOffers, error) => {
      if (error) {
        console.error("Error fetching offers:", error);
        setError(error.message);
        setLoading(false);
        return;
      }
      if (!Array.isArray(fetchedOffers)) return;
        setError(null);
        setOffers(fetchedOffers);
        setLoading(false);
    } });

    return () => unsubscribe();
  }, [user]);

  const updateOfferStatus = async (offerId, status) => {
    try {
      if (status === "Accepted") await api.offers.accept(offerId);
      else await api.offers.reject(offerId, "");
    } catch (err) {
      console.error("Error updating offer status:", err);
    }
  };

  const isExpress = activeProvider.startsWith("express");
  const handleCounterOffer = async (offer) => {
    const price = window.prompt("Enter your counter-offer price", String(offer.offerPrice || ""));
    if (price === null || !Number.isFinite(Number(price))) return;
    try {
      await api.offers.counter(offer.id, Number(price));
    } catch (error) {
      console.error("Counter-offer failed:", error);
    }
  };

  const updateDelivery = async (offer, deliveryStatus) => {
    try {
      await api.offers.setDelivery(offer.id, deliveryStatus);
    } catch (error) {
      console.error("Delivery status update failed:", error);
    }
  };

  const renderExpressActions = (offer) => !isExpress ? null : (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {offer.status === "Pending" && (
        <button type="button" onClick={() => handleCounterOffer(offer)} className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-[11px] font-semibold text-gray-700">
          Counter-offer
        </button>
      )}
      {offer.status === "Paid" && ["Processing", "Shipped", "Delivered"].map((status) => (
        <button key={status} type="button" onClick={() => updateDelivery(offer, status)} className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-[11px] font-semibold text-gray-700">
          {status}
        </button>
      ))}
    </div>
  );

  const handleReviewOffer = (offer) => {
    setSelectedOffer(offer);
    setShowReviewOverlay(true);
  };

  const handleViewDelivery = (offer) => {
    navigate(`/farmerstracking/${offer.id}`);
  };

  const handleViewPayment = async (offer) => {
    try {
      const data = await api.offers.get(offer.id);
      setPaymentStatus(data?.paid || data?.status === "Paid" ? "Paid" : "Unpaid");
      setSelectedOffer(offer);
      setShowPaymentOverlay(true);
    } catch (err) {
      console.error("Error fetching payment detail:", err);
    }
  };

  // Filtered Offers Logic
  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      (offer.product || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (offer.buyerName || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      (offer.status || "").toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status = "Pending") => {
    switch (status.toLowerCase()) {
      case "accepted":
        return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "paid":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "rejected":
        return "bg-red-50 text-red-600 border-red-100";
      default:
        return "bg-amber-50 text-amber-600 border-amber-100";
    }
  };

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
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
          Fetching buyer offers...
        </p>
      </div>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto space-y-6 font-[Poppins] p-4 md:p-8">
      
      {/* Header Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Received Buyer Offers</h1>
          <p className="text-xs text-gray-500 font-inter mt-0.5">
            Accept, reject, or track payments for incoming buyer bids on your produce.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          
          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Icon
              icon="ri:search-line"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              width={18}
              height={18}
            />
            <input
              type="text"
              placeholder="Search produce or buyer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-gray-700 focus:outline-none focus:border-[#3D8236] transition-all"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Countered">Countered</option>
            <option value="Accepted">Accepted</option>
            <option value="Paid">Paid</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>
      </div>

      {/* Main Content Area */}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        {filteredOffers.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <Icon icon="lucide:inbox" className="mx-auto w-12 h-12 text-gray-300 mb-3" />
            <h3 className="text-gray-800 font-semibold text-base">No offers found</h3>
            <p className="text-gray-400 text-xs mt-1">
              {searchTerm || statusFilter !== "All"
                ? "No received bids match your current search criteria."
                : "You have not received any buyer offers yet."}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile View (Animated Offer Cards) */}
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
                    {/* Top Row */}
                    <div className="flex items-start gap-3">
                      <img
                        src={offer.image || "https://images.unsplash.com/photo-1595855759920-86582396756a?w=150&auto=format&fit=crop&q=80"}
                        alt={offer.product}
                        className="w-14 h-14 object-cover rounded-2xl border border-gray-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <h3 className="font-bold text-gray-900 text-sm truncate">
                            {offer.product || "Farm Produce"}
                          </h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(offer.status)}`}>
                            {offer.status || "Pending"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 font-inter mt-0.5">
                          {offer.formattedOrderId || `OID-${offer.id.substring(0, 4)}`}
                        </p>
                      </div>
                    </div>

                    {/* Offer Details Grid */}
                    <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-gray-100">
                      <div>
                        <p className="text-gray-400">Buyer</p>
                        <p className="font-semibold text-gray-800 mt-0.5 truncate">
                          {offer.buyerName || "Local Buyer"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Quantity</p>
                        <p className="font-semibold text-gray-800 mt-0.5">{offer.quantity} kg</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-400">Offered Total</p>
                        <p className="font-bold text-[#3D8236] text-sm mt-0.5">
                          ₦{(parseFloat(offer.offerPrice || 0) * parseFloat(offer.quantity || 1)).toLocaleString("en-NG")}
                        </p>
                      </div>
                    </div>

                    {/* Dynamic Action Controls */}
                    {offer.status === "Pending" ? (
                      <div className="flex gap-2">
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          onClick={() => updateOfferStatus(offer.id, "Accepted")}
                          className="flex-1 py-2.5 rounded-xl bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs shadow-md shadow-[#3D8236]/20 transition-all"
                        >
                          Accept
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          onClick={() => updateOfferStatus(offer.id, "Rejected")}
                          className="flex-1 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-xs transition-all"
                        >
                          Reject
                        </motion.button>
                      </div>
                    ) : (
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          if (offer.status === "Accepted") handleViewPayment(offer);
                          else if (offer.status === "Rejected") handleReviewOffer(offer);
                          else if (offer.status === "Paid") handleViewDelivery(offer);
                        }}
                        className={`w-full py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-all ${
                          offer.status === "Accepted"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : offer.status === "Paid"
                            ? "bg-[#3D8236] text-white shadow-md shadow-[#3D8236]/20"
                            : "bg-red-50 text-red-600 border border-red-100"
                        }`}
                      >
                        <Icon
                          icon={
                            offer.status === "Accepted"
                              ? "mdi:wallet-outline"
                              : offer.status === "Paid"
                              ? "mdi:truck-delivery-outline"
                              : "mdi:eye-outline"
                          }
                          width={16}
                          height={16}
                        />
                        <span>
                          {offer.status === "Accepted"
                            ? "View Payment"
                            : offer.status === "Paid"
                            ? "View Delivery"
                            : "Review Offer"}
                        </span>
                      </motion.button>
                    )}
                    {renderExpressActions(offer)}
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
                      <th className="p-4 pl-6">Produce</th>
                      <th className="p-4">Buyer</th>
                      <th className="p-4">Quantity</th>
                      <th className="p-4">Total Offered</th>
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
                          {/* Produce Info */}
                          <td className="p-4 pl-6">
                            <div className="flex items-center gap-3">
                              <img
                                src={offer.image || "https://images.unsplash.com/photo-1595855759920-86582396756a?w=150&auto=format&fit=crop&q=80"}
                                alt={offer.product}
                                className="w-12 h-12 rounded-2xl object-cover border border-gray-100 shrink-0"
                              />
                              <div>
                                <h4 className="font-bold text-gray-900 text-sm">
                                  {offer.product || "Farm Produce"}
                                </h4>
                                <span className="text-[11px] font-semibold text-[#3D8236]">
                                  {offer.formattedOrderId || `OID-${offer.id.substring(0, 4)}`}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Buyer */}
                          <td className="p-4 font-semibold text-gray-700 text-xs">
                            {offer.buyerName || "Local Buyer"}
                          </td>

                          {/* Quantity */}
                          <td className="p-4 text-xs font-semibold text-gray-700">
                            {offer.quantity} kg
                          </td>

                          {/* Price */}
                          <td className="p-4 text-sm font-bold text-[#3D8236]">
                            ₦{(parseFloat(offer.offerPrice || 0) * parseFloat(offer.quantity || 1)).toLocaleString("en-NG")}
                          </td>

                          {/* Status */}
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(offer.status)}`}>
                              {offer.status || "Pending"}
                            </span>
                          </td>

                          {/* Action */}
                          <td className="p-4 pr-6">
                            {offer.status === "Pending" ? (
                              <div className="flex items-center gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.03 }}
                                  whileTap={{ scale: 0.96 }}
                                  onClick={() => updateOfferStatus(offer.id, "Accepted")}
                                  className="px-3.5 py-2 rounded-xl bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs shadow-md shadow-[#3D8236]/20 transition-all"
                                >
                                  Accept
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.03 }}
                                  whileTap={{ scale: 0.96 }}
                                  onClick={() => updateOfferStatus(offer.id, "Rejected")}
                                  className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-xs transition-all"
                                >
                                  Reject
                                </motion.button>
                              </div>
                            ) : (
                              <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => {
                                  if (offer.status === "Accepted") handleViewPayment(offer);
                                  else if (offer.status === "Rejected") handleReviewOffer(offer);
                                  else if (offer.status === "Paid") handleViewDelivery(offer);
                                }}
                                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                                  offer.status === "Accepted"
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : offer.status === "Paid"
                                    ? "bg-[#3D8236] text-white shadow-md shadow-[#3D8236]/20"
                                    : "bg-red-50 text-red-600 border border-red-100"
                                }`}
                              >
                                <Icon
                                  icon={
                                    offer.status === "Accepted"
                                      ? "mdi:wallet-outline"
                                      : offer.status === "Paid"
                                      ? "mdi:truck-delivery-outline"
                                      : "mdi:eye-outline"
                                  }
                                  width={16}
                                  height={16}
                                />
                                <span>
                                  {offer.status === "Accepted"
                                    ? "View Payment"
                                    : offer.status === "Paid"
                                    ? "View Delivery"
                                    : "Review Offer"}
                                </span>
                              </motion.button>
                            )}
                            {renderExpressActions(offer)}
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

      {/* Review Offer Modal Overlay */}
      <AnimatePresence>
        {showReviewOverlay && selectedOffer && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white p-6 md:p-8 rounded-3xl max-w-md w-full shadow-2xl border border-gray-100 relative space-y-4 font-[Poppins]"
            >
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                Offer Summary
              </h3>

              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="font-semibold text-gray-400">Product:</span>
                  <span className="font-bold text-gray-800">{selectedOffer.product}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="font-semibold text-gray-400">Quantity:</span>
                  <span className="font-bold text-gray-800">{selectedOffer.quantity} kg</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="font-semibold text-gray-400">Buyer Name:</span>
                  <span className="font-bold text-gray-800">{selectedOffer.buyerName || "Local Buyer"}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="font-semibold text-gray-400">Offered Price:</span>
                  <span className="font-bold text-[#3D8236]">
                    ₦{(parseFloat(selectedOffer.offerPrice || 0) * parseFloat(selectedOffer.quantity || 1)).toLocaleString("en-NG")}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="font-semibold text-gray-400">Status:</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold border ${getStatusBadge(selectedOffer.status)}`}>
                    {selectedOffer.status}
                  </span>
                </div>
              </div>

              <div className="pt-2 text-right">
                <button
                  type="button"
                  onClick={() => setShowReviewOverlay(false)}
                  className="w-full bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs py-3 rounded-2xl transition-all shadow-md shadow-[#3D8236]/20"
                >
                  Close Summary
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Details Overlay */}
      <AnimatePresence>
        {showPaymentOverlay && selectedOffer && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white p-6 md:p-8 rounded-3xl max-w-md w-full shadow-2xl border border-gray-100 relative space-y-4 font-[Poppins]"
            >
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                Payment Audit Status
              </h3>

              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="font-semibold text-gray-400">Produce:</span>
                  <span className="font-bold text-gray-800">{selectedOffer.product}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="font-semibold text-gray-400">Buyer:</span>
                  <span className="font-bold text-gray-800">{selectedOffer.buyerName || "Local Buyer"}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="font-semibold text-gray-400">Payment Status:</span>
                  <span
                    className={`font-bold px-2.5 py-0.5 rounded-full ${
                      paymentStatus === "Paid"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                        : "bg-red-50 text-red-600 border border-red-200"
                    }`}
                  >
                    {paymentStatus}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowPaymentOverlay(false)}
                  className="w-full bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs py-3 rounded-2xl transition-all shadow-md shadow-[#3D8236]/20"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
};

export default FarmersOffers;