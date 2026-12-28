import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { formatPrice, listingUnit } from "../../../services/listingView";

const MakeOffer = ({ product, onOff }) => {
  const [quantity, setQuantity] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [messageToFarmer, setMessageToFarmer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { currentUser } = useAuth();

  const productPrice = product?.price
    ? Number(String(product.price).replace(/,/g, ""))
    : 0;

  const unit = listingUnit(product) || "unit";
  const [offerPrice, setOfferPrice] = useState(productPrice > 0 ? String(productPrice) : "");

  const calculatedPrice = quantity && offerPrice
    ? (Number(offerPrice) * parseInt(quantity, 10)).toFixed(2)
    : "0.00";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error("Please log in to make an offer.");
      return;
    }

    if (!quantity || parseFloat(quantity) <= 0) {
      toast.error("Please enter a valid quantity.");
      return;
    }

    if (!(Number(offerPrice) > 0)) {
      toast.error("Please enter the price you want to offer.");
      return;
    }

    if (!deliveryDate || !deliveryLocation) {
      toast.error("Please fill in delivery date and location.");
      return;
    }

    setIsSubmitting(true);

    try {
      await api.offers.create({
        listingId: product.id,
        quantity: Number.parseInt(quantity, 10),
        offerPrice: Number(offerPrice),
        deliveryDate,
        deliveryLocation,
        messageToFarmer,
      });
      toast.success("Offer submitted successfully!");
      onOff(); // Close modal
    } catch (error) {
      console.error("Error sending offer:", error);
      toast.error(error.message || "Failed to send offer. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        
        {/* Backdrop overlay click handler */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onOff}
          className="fixed inset-0"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full border border-gray-100 shadow-2xl relative z-10 space-y-6 font-[Poppins] my-8"
        >
          {/* Modal Top Navigation */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Make An Offer</h2>
              <p className="text-xs text-gray-400 font-inter mt-0.5">
                Send a direct purchase offer to the farmer.
              </p>
            </div>
            <button
              type="button"
              onClick={onOff}
              className="p-2 rounded-xl bg-slate-50 text-gray-400 hover:text-gray-700 hover:bg-slate-100 transition-colors"
            >
              <Icon icon="carbon:close" width={20} height={20} />
            </button>
          </div>

          {/* Target Product Summary Card */}
          {product && (
            <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-gray-100">
              {product.image && (
                <img
                  src={product.image}
                  alt={product.prod || product.title}
                  className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-900 text-sm truncate">
                  {product.prod || product.title || "Selected Produce"}
                </h4>
                <p className="text-xs text-[#3D8236] font-semibold mt-0.5">
                  {formatPrice(productPrice)}{productPrice > 0 && <span className="text-gray-600 font-normal"> per {unit}</span>}
                </p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold text-gray-700">
            
            {/* Quantity Input & Calculated Price Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="quantity" className="block mb-1.5 font-medium text-gray-600">
                  Quantity ({unit})
                </label>
                <input
                  type="number"
                  id="quantity"
                  min="1"
                  step="1"
                  max={product?.remainingQuantity || undefined}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all"
                  placeholder="e.g. 10"
                />
              </div>

              <div>
                <label htmlFor="offerprice" className="block mb-1.5 font-medium text-gray-600">
                  Your price per {unit} (₦)
                </label>
                <input
                  type="number"
                  id="offerprice"
                  min="1"
                  step="any"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all"
                  placeholder="e.g. 15000"
                />
              </div>

              <div className="md:col-span-2">
                <span className="block mb-1.5 font-medium text-gray-600">
                  Total
                </span>
                <div className="w-full bg-emerald-50/60 border border-emerald-100 rounded-2xl py-3 px-3.5 text-xs font-bold text-[#3D8236] flex items-center justify-between">
                  <span>₦{Number(calculatedPrice).toLocaleString("en-NG", { minimumFractionDigits: 2 })}</span>
                  <Icon icon="ri:calculator-line" className="text-[#3D8236]/60 w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Delivery Location */}
            <div>
              <label htmlFor="deliverylocation" className="block mb-1.5 font-medium text-gray-600">
                Delivery Location / Address
              </label>
              <input
                type="text"
                id="deliverylocation"
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all"
                placeholder="e.g. Ahmadu Bello Way, Victoria Island"
              />
            </div>

            {/* Preferred Delivery Date */}
            <div>
              <label htmlFor="deliverydate" className="block mb-1.5 font-medium text-gray-600">
                Preferred Delivery Date
              </label>
              <input
                type="date"
                id="deliverydate"
                min={new Date().toISOString().slice(0, 10)}
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-base text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all"
              />
            </div>

            {/* Message to Farmer */}
            <div>
              <label htmlFor="message" className="block mb-1.5 font-medium text-gray-600">
                Note / Message for Farmer
              </label>
              <textarea
                id="message"
                rows={3}
                value={messageToFarmer}
                onChange={(e) => setMessageToFarmer(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-2xl p-3.5 text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all resize-none"
                placeholder="Specify preferred delivery times, packaging preferences..."
              />
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={onOff}
                className="px-5 py-2.5 rounded-2xl border border-gray-200 text-gray-600 hover:bg-slate-50 text-xs font-semibold transition-all"
              >
                Cancel
              </button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-2.5 rounded-2xl text-white text-xs font-semibold shadow-md shadow-[#3D8236]/20 flex items-center justify-center gap-2 transition-all ${
                  isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#3D8236] hover:bg-[#2c7125]"
                }`}
              >
                {isSubmitting && (
                  <Icon icon="svg-spinners:180-ring-with-bg" width={16} height={16} />
                )}
                <span>{isSubmitting ? "Sending..." : "Submit Offer"}</span>
              </motion.button>
            </div>

          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default MakeOffer;