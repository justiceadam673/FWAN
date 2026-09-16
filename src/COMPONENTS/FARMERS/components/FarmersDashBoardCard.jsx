import { Icon } from "@iconify/react";
import React from "react";
import { motion } from "framer-motion";

const FarmersDashBoardCard = ({ cardNumber, nairaSIgn, cardText, icon }) => {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      className="w-full bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between h-[140px] font-[Poppins]"
    >
      {/* Top Header: Icon Container + Stat Badge */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {cardText}
        </span>

        <div className="w-10 h-10 rounded-2xl bg-[#3D8236]/10 text-[#3D8236] flex items-center justify-center">
          <Icon icon={icon} width={22} height={22} />
        </div>
      </div>

      {/* Main Metric Value */}
      <div className="mt-2">
        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight flex items-baseline gap-1">
          {nairaSIgn && (
            <span className="text-lg lg:text-xl font-semibold text-[#3D8236]">
              {nairaSIgn}
            </span>
          )}
          <span>{cardNumber}</span>
        </h3>
      </div>

      {/* Subtle Bottom Highlight Line */}
      <div className="w-full h-1 bg-gray-50 rounded-full overflow-hidden mt-3">
        <div className="w-1/3 h-full bg-[#3D8236] rounded-full" />
      </div>
    </motion.div>
  );
};

export default FarmersDashBoardCard;