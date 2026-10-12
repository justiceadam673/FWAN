import React from "react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toDate } from "../../../services/api";

const formatCurrency = (value) => {
  if (value == null || isNaN(value)) return "₦0.00";
  const num = parseFloat(value.toString().replace(/[^\d.]/g, ""));
  if (isNaN(num)) return "₦0.00";
  return `₦${num.toLocaleString("en-NG", { minimumFractionDigits: 2 })}`;
};

const BuyersCartTable = ({
  offer,
  status,
  onStatusChange,
  isMobile,
  onMakeOffer,
  onCompletePayment,
  activeProvider = "firebase",
  onAcceptCounter,
  onCancelOffer,
  onConfirmReceipt,
}) => {
  const navigate = useNavigate();

  const {
    id,
    image,
    product,
    quantity,
    offerPrice,
    totalValue,
    timestamp,
    paymentStatus,
    docId,
  } = offer;

  const displayDate = toDate(offer.date || timestamp)?.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }) || "N/A";

  // Action Buttons Rendering
  const renderActionButtons = () => {
    const isPaid = paymentStatus === "Paid" || status === "Paid";

    if (isPaid) {
      return (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate(`/buyerstracking/${docId}`)}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-md shadow-blue-500/15 transition-colors"
        >
          <Icon icon="lucide:truck" width={15} height={15} />
          <span>Track Delivery</span>
        </motion.button>
      );
    }

    if (status === "Accepted") {
      return (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onCompletePayment}
          className="flex items-center gap-1.5 bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-md shadow-[#3D8236]/20 transition-colors"
        >
          <Icon icon="lucide:credit-card" width={15} height={15} />
          <span>Complete Payment</span>
        </motion.button>
      );
    }

    if (status === "Rejected") {
      return (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate(`/buyersoverview`)}
          className="flex items-center gap-1.5 border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs px-3.5 py-2 rounded-xl transition-colors"
        >
          <Icon icon="lucide:eye" width={15} height={15} />
          <span>Browse Products</span>
        </motion.button>
      );
    }

    return (
      <div className="flex items-center gap-1.5 bg-gray-100 text-gray-400 font-semibold text-xs px-3.5 py-2 rounded-xl cursor-not-allowed">
        <Icon icon="lucide:clock" width={15} height={15} />
        <span>Awaiting Approval</span>
      </div>
    );
  };

  const renderProviderActions = () => {
    if (!activeProvider.startsWith("express")) return null;
    return (
      <div className="mt-2 flex flex-wrap justify-end gap-2">
        {(status === "Countered" || status === "Counter-offered" || offer.counterOfferPrice) && (
          <button type="button" onClick={() => onAcceptCounter?.(offer)} className="rounded-lg border border-emerald-200 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700">
            Accept counter
          </button>
        )}
        {["Pending", "Accepted", "Countered", "Counter-offered"].includes(status) && (
          <button type="button" onClick={() => onCancelOffer?.(offer)} className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-[11px] font-semibold text-gray-600">
            Cancel
          </button>
        )}
        {offer.deliveryStatus === "Delivered" && (
          <button type="button" onClick={() => onConfirmReceipt?.(offer)} className="rounded-lg border border-blue-200 px-2.5 py-1.5 text-[11px] font-semibold text-blue-700">
            Confirm receipt
          </button>
        )}
      </div>
    );
  };

  // Styled Status Pill Badge
  const renderStatusBadge = () => {
    if (status === "Paid") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
          Paid
        </span>
      );
    }
    if (status === "Accepted") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          Accepted
        </span>
      );
    }
    if (status === "Rejected") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-600 border border-red-100">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
          Rejected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-600 border border-amber-100">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
        Pending
      </span>
    );
  };

  // Mobile View
  if (isMobile) {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        className="rounded-3xl bg-white p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all font-[Poppins]"
      >
        <div className="flex justify-between items-start gap-2 mb-3">
          <div>
            <h3 className="font-bold text-gray-900 text-base">{product || "Produce Offer"}</h3>
            <span className="text-xs text-gray-400 font-inter">{displayDate}</span>
          </div>
          {renderStatusBadge()}
        </div>

        <div className="flex gap-4 my-3 items-center bg-slate-50 p-3 rounded-2xl">
          <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-200 shrink-0 flex items-center justify-center">
            {image ? (
              <img
                src={image}
                alt={product}
                className="w-full h-full object-cover"
              />
            ) : (
              <Icon icon="lucide:image" className="text-gray-400" width={24} height={24} />
            )}
          </div>

          <div className="flex-1 text-xs space-y-1">
            <div className="flex justify-between text-gray-600">
              <span>Quantity:</span>
              <strong className="text-gray-900 font-semibold">{quantity} kg</strong>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Offer Rate:</span>
              <strong className="text-gray-900 font-semibold">{formatCurrency(offerPrice)}</strong>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Total Value:</span>
              <strong className="text-[#3D8236] font-bold">{formatCurrency(totalValue)}</strong>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-gray-100">
          {renderActionButtons()}
        </div>
        {renderProviderActions()}
      </motion.div>
    );
  }

  // Desktop Table Row
  return (
    <motion.tr
      whileHover={{ backgroundColor: "#F8FAFC" }}
      className="transition-colors border-b border-gray-100 font-[Poppins]"
    >
      <td className="p-4 pl-6 font-medium text-xs text-gray-400">#{id}</td>
      <td className="p-4">
        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center border border-gray-100">
          {image ? (
            <img
              src={image}
              alt={product}
              className="w-full h-full object-cover"
            />
          ) : (
            <Icon icon="lucide:image" className="text-gray-400" width={20} height={20} />
          )}
        </div>
      </td>
      <td className="p-4 font-bold text-gray-900 text-sm">{product}</td>
      <td className="p-4 text-xs font-semibold text-gray-700">{quantity} kg</td>
      <td className="p-4 text-xs font-medium text-gray-600">{formatCurrency(offerPrice)}</td>
      <td className="p-4 text-sm font-bold text-[#3D8236]">{formatCurrency(totalValue)}</td>
      <td className="p-4 text-xs text-gray-500 font-inter">{displayDate}</td>
      <td className="p-4">{renderStatusBadge()}</td>
      <td className="p-4 pr-6">
        {renderActionButtons()}
        {renderProviderActions()}
      </td>
    </motion.tr>
  );
};

export default BuyersCartTable;