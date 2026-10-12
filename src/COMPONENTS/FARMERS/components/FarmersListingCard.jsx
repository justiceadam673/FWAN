import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const FarmersListingCard = ({
  id,
  image,
  prodHeader = "Product",
  prod,
  quantityHeader = "Quantity",
  quantity = "0 kg",
  priceHeader = "Price",
  price,
  offersHeader = "Offers",
  offers = 0,
  statusHeader = "Status",
  status = "In Stock",
  onRemove,
}) => {
  const [quantityValue = "0", unit = "kg"] = (quantity || "").split(" ");
  const isSoldOut = parseFloat(quantityValue) <= 0 || status === "Sold Out";

  const handleRemove = () => {
    if (window.confirm("Are you sure you want to remove this listing?")) {
      onRemove();
    }
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 font-[Poppins]"
    >
      {/* Produce Image Thumbnail */}
      <div className="relative flex-shrink-0 w-full sm:w-24 h-32 sm:h-24 rounded-2xl overflow-hidden bg-slate-50 border border-gray-100 group">
        {image ? (
          <img
            src={image}
            alt={prod || "Produce Image"}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-2 text-center">
            <Icon icon="ri:plant-line" className="w-8 h-8 text-gray-300 mb-1" />
            <span className="text-[10px] font-medium leading-tight">No image</span>
          </div>
        )}

        {/* Floating Stock Badge */}
        <span
          className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-md ${
            isSoldOut
              ? "bg-red-500/90 text-white border-red-400"
              : "bg-emerald-500/90 text-white border-emerald-400"
          }`}
        >
          {isSoldOut ? "Sold Out" : "In Stock"}
        </span>
      </div>

      {/* Main Details Grid */}
      <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        
        {/* Produce Name */}
        <div className="bg-slate-50/80 p-3 rounded-2xl border border-gray-100/80">
          <p className="text-gray-400 font-medium capitalize mb-0.5">{prodHeader}</p>
          <p className="font-bold text-gray-900 text-sm truncate">{prod || "N/A"}</p>
        </div>

        {/* Quantity */}
        <div className="bg-slate-50/80 p-3 rounded-2xl border border-gray-100/80">
          <p className="text-gray-400 font-medium capitalize mb-0.5">{quantityHeader}</p>
          <p className="font-bold text-gray-800 text-sm">
            {quantityValue} <span className="text-xs font-semibold text-gray-500">{unit}</span>
          </p>
        </div>

        {/* Price */}
        <div className="bg-slate-50/80 p-3 rounded-2xl border border-gray-100/80">
          <p className="text-gray-400 font-medium capitalize mb-0.5">{priceHeader}</p>
          <p className="font-bold text-[#3D8236] text-sm">
            ₦{parseFloat(price || 0).toLocaleString("en-NG")}
          </p>
        </div>

        {/* Active Offers */}
        <div className="bg-slate-50/80 p-3 rounded-2xl border border-gray-100/80">
          <p className="text-gray-400 font-medium capitalize mb-0.5">{offersHeader}</p>
          <div className="flex items-center gap-1.5">
            <p className="font-bold text-gray-900 text-sm">{offers}</p>
            <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
              bids
            </span>
          </div>
        </div>

      </div>

      {/* Actions Section */}
      <div className="flex items-center justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRemove}
          className="flex items-center justify-center gap-1.5 w-full sm:w-auto text-xs font-semibold px-4 py-2.5 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 transition-all"
        >
          <Icon icon="ri:delete-bin-6-line" width={16} height={16} />
          <span>Remove</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FarmersListingCard;