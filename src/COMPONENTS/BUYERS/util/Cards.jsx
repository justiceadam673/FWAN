import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import Star from "../../../assets/img/star.png";
import AddListingModal from "../modals/AddListingModal";
import MakeOffer from "../modals/MakeOffer";

const Cards = ({
  img,
  name,
  farmer,
  ratings,
  price,
  quantity,
  location,
  harvestDate,
  availableUntil,
  description,
  reviews,
}) => {
  const [activeModal, setActiveModal] = useState(null);

  const product = {
    image: img,
    name,
    farmer,
    rating: ratings,
    price,
    quantity,
    location,
    harvestDate,
    availableUntil,
    description,
    reviews,
  };

  const handleClose = () => setActiveModal(null);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="max-w-[452px] w-full bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all font-[Poppins] flex flex-col justify-between"
    >
      {/* Produce Image with Floating Rating Badge */}
      <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-50 border border-gray-100 mb-4 group">
        {img ? (
          <img
            src={img}
            alt={name || "Produce Image"}
            crossOrigin="anonymous"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-2 text-center">
            <Icon icon="ri:plant-line" className="w-10 h-10 text-gray-300 mb-1" />
            <span className="text-xs font-medium">No image available</span>
          </div>
        )}

        {/* Floating Rating Badge */}
        {ratings && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-gray-100 text-xs font-bold text-amber-700 shadow-sm">
            <img src={Star} alt="Star rating" className="w-3.5 h-3.5" />
            <span>{ratings}</span>
          </div>
        )}
      </div>

      {/* Header Info */}
      <div className="space-y-1 mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight line-clamp-1">
          {name || "Fresh Produce"}
        </h2>
        <p className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">
          <Icon icon="fluent:person-28-regular" width={16} height={16} className="text-[#3D8236]" />
          <span>{farmer || "Verified Farmer"}</span>
        </p>
      </div>

      {/* Quantity & Price Metric Cards */}
      <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3.5 rounded-2xl border border-gray-100 text-xs mb-5">
        <div>
          <p className="text-gray-400 font-medium mb-0.5">Quantity</p>
          <p className="font-bold text-gray-800 text-sm">{quantity || "In Stock"}</p>
        </div>
        <div>
          <p className="text-gray-400 font-medium mb-0.5">Price per unit</p>
          <p className="font-bold text-[#3D8236] text-sm">{price || "N/A"}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModal("details")}
          className="w-full sm:flex-1 py-3 px-4 rounded-2xl border border-[#3D8236] text-[#3D8236] hover:bg-emerald-50 text-xs font-semibold transition-all text-center"
        >
          View Details
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModal("offer")}
          className="w-full sm:flex-1 py-3 px-4 rounded-2xl bg-[#3D8236] hover:bg-[#2c7125] text-white text-xs font-semibold shadow-md shadow-[#3D8236]/20 transition-all text-center"
        >
          Make an Offer
        </motion.button>
      </div>

      {/* Modal Overlays */}
      <AnimatePresence>
        {activeModal === "details" && (
          <AddListingModal
            product={product}
            onClose={handleClose}
            onMakeOffer={() => setActiveModal("offer")}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal === "offer" && (
          <MakeOffer product={product} onOff={handleClose} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Cards;