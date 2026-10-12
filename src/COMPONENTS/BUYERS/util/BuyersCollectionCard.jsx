import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const BuyersCollectionCard = ({
  image,
  title,
  seller,
  rating,
  quantity,
  price,
  onViewDetails,
  onMakeOffer,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full font-[Poppins]"
    >
      {/* Top Image & Floating Rating Badge */}
      <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden bg-slate-50 border border-gray-100 mb-4 group">
        {image ? (
          <img
            src={image}
            alt={title || "Farm Produce"}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-2 text-center">
            <Icon icon="ri:plant-line" className="w-10 h-10 text-gray-300 mb-1" />
            <span className="text-xs font-medium">No image available</span>
          </div>
        )}

        {/* Floating Rating Badge */}
        {rating && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-gray-100 text-xs font-bold text-amber-700 shadow-sm">
            <Icon icon="ri:star-fill" className="text-amber-500 w-3.5 h-3.5" />
            <span>{rating}</span>
          </div>
        )}
      </div>

      {/* Produce Title & Seller */}
      <div className="flex flex-col gap-3 flex-grow">
        <div>
          <h3 className="text-base md:text-lg font-bold text-gray-900 line-clamp-1">
            {title || "Fresh Produce"}
          </h3>
          <p className="text-xs font-medium text-gray-500 mt-0.5 flex items-center gap-1">
            <Icon icon="fluent:person-28-regular" width={14} height={14} className="text-[#3D8236]" />
            <span>{seller || "Verified Farmer"}</span>
          </p>
        </div>

        {/* Quantity & Price Metric Grid */}
        <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-2xl border border-gray-100 text-xs">
          <div>
            <p className="text-gray-400 font-medium">Quantity</p>
            <p className="font-bold text-gray-800 mt-0.5">{quantity || "In Stock"}</p>
          </div>
          <div>
            <p className="text-gray-400 font-medium">Price</p>
            <p className="font-bold text-[#3D8236] mt-0.5">{price || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-col sm:flex-row gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onViewDetails}
          className="flex-1 border border-[#3D8236] text-[#3D8236] hover:bg-emerald-50 rounded-2xl py-2.5 text-xs font-semibold transition-all text-center"
        >
          View Details
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onMakeOffer}
          className="flex-1 bg-[#3D8236] hover:bg-[#2c7125] text-white rounded-2xl py-2.5 text-xs font-semibold shadow-md shadow-[#3D8236]/20 transition-all text-center"
        >
          Make Offer
        </motion.button>
      </div>
    </motion.div>
  );
};

export default BuyersCollectionCard;