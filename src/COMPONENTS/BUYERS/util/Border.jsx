import React from "react";
import RisingArrow from "../../../assets/img/risingarrow.png";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const Border = ({
  overviewHeader,
  overviewIcon,
  overviewDigits,
  overviewHistory,
  color = "#3D8236", // Default to brand green if not provided
}) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex w-full p-6 flex-col justify-between gap-4 rounded-3xl border border-gray-100 bg-white shadow-sm font-[Poppins]"
    >
      {/* Header & Icon Row */}
      <div className="flex w-full items-center justify-between">
        <h3 className="text-gray-500 font-medium text-xs md:text-sm tracking-wide">
          {overviewHeader}
        </h3>
        
        {overviewIcon && (
          <div
            className="p-2.5 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `${color}15`, // Light translucent tint of the color
              color: color,
            }}
          >
            <Icon icon={overviewIcon} width={22} height={22} color={color} />
          </div>
        )}
      </div>

      {/* Digits & Trend Stats */}
      <div className="space-y-2">
        <h2 className="text-gray-900 font-bold text-2xl md:text-3xl tracking-tight">
          {overviewDigits}
        </h2>

        {overviewHistory && (
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <div className="flex items-center gap-1 bg-emerald-50 text-[#3D8236] px-2 py-0.5 rounded-full border border-emerald-100 font-bold">
              <img src={RisingArrow} alt="Rising Trend" className="w-3 h-3" />
              <span>+{overviewHistory}</span>
            </div>
            <span>from last week</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Border;