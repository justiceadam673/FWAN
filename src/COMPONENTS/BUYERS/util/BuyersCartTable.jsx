import React from "react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ProducePhoto from "../../GENERAL-UTILITY/ProducePhoto";
import StatusBadge from "../../GENERAL-UTILITY/StatusBadge";
import { toDate } from "../../../services/api";

const formatCurrency = (value) => {
  if (value == null || isNaN(value)) return "₦0";
  const num = parseFloat(value.toString().replace(/[^\d.]/g, ""));
  if (isNaN(num)) return "₦0";
  return `₦${num.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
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

  const isCountered = status === "Countered" || status === "Counter-offered";

  // Action Buttons Rendering
  const renderActionButtons = () => {
    const isPaid = paymentStatus === "Paid" || status === "Paid";

    if (isPaid) {
      return (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate(`/buyerstracking/${docId}`)}
          className="flex items-center gap-1.5 bg-brand hover:bg-brand-dark text-white font-semibold text-xs px-3.5 py-2 rounded-full transition-colors"
        >
          <Icon icon="lucide:truck" width={15} height={15} />
          <span>Track delivery</span>
        </motion.button>
      );
    }

    if (status === "Accepted") {
      return (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onCompletePayment}
          className="flex items-center gap-1.5 bg-brand hover:bg-brand-dark text-white font-semibold text-sm px-3.5 py-2 rounded-full transition-colors"
        >
          <Icon icon="lucide:credit-card" width={15} height={15} />
          <span>Pay now</span>
        </motion.button>
      );
    }

    if (status === "Rejected") {
      return (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate(`/buyersoverview`)}
          className="flex items-center gap-1.5 border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm px-3.5 py-2 rounded-full transition-colors"
        >
          <Icon icon="lucide:eye" width={15} height={15} />
          <span>Browse the market</span>
        </motion.button>
      );
    }

    return (
      <div className="flex items-center gap-1.5 bg-gray-100 text-gray-600 font-medium text-sm px-3.5 py-2 rounded-xl">
        <Icon icon="lucide:clock" width={15} height={15} />
        <span>{isCountered ? "Farmer replied" : "Waiting for the farmer"}</span>
      </div>
    );
  };

  const renderProviderActions = () => {
    if (!activeProvider.startsWith("express")) return null;
    return (
      <div className={`mt-2 flex flex-wrap gap-2 ${isMobile ? "justify-end" : ""}`}>
        {(status === "Countered" || status === "Counter-offered" || offer.counterOfferPrice) && (
          <button type="button" onClick={() => onAcceptCounter?.(offer)} className="rounded-full border border-emerald-200 min-h-10 px-3 text-sm font-medium text-emerald-700">
            Accept counter
          </button>
        )}
        {["Pending", "Accepted", "Countered", "Counter-offered"].includes(status) && (
          <button type="button" onClick={() => onCancelOffer?.(offer)} className="rounded-full border border-gray-200 min-h-10 px-3 text-sm font-medium text-gray-600">
            Cancel
          </button>
        )}
        {offer.deliveryStatus === "Delivered" && (
          <button type="button" onClick={() => onConfirmReceipt?.(offer)} className="rounded-full border border-brand min-h-10 px-3 text-sm font-medium text-brand-dark">
            Confirm receipt
          </button>
        )}
      </div>
    );
  };


  // Mobile View
  if (isMobile) {
    return (
      <motion.div
        
        className="rounded-3xl bg-white p-5 shadow-sm hover:shadow-md transition-all"
      >
        <div className="flex justify-between items-start gap-2 mb-3">
          <div>
            <h3 className="font-bold text-gray-900 text-base">{product || "Produce Offer"}</h3>
            <span className="text-xs text-gray-400">{displayDate}</span>
          </div>
          <StatusBadge status={status} />
        </div>

        <div className="flex gap-4 my-3 items-center bg-slate-50 p-3 rounded-2xl">
          <ProducePhoto src={image} name={product} className="h-16 w-16" />

          <div className="flex-1 text-sm space-y-1">
            <div className="flex justify-between text-gray-600">
              <span>Quantity</span>
              <strong className="text-gray-900 font-semibold">{quantity} {offer.unit || ""}</strong>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Your price</span>
              <strong className="text-gray-900 font-semibold">{formatCurrency(offerPrice)}</strong>
            </div>
            {offer.counterOfferPrice && (
              <div className="flex justify-between text-gray-600">
                <span>Farmer’s price</span>
                <strong className="font-semibold text-gray-900">{formatCurrency(offer.counterOfferPrice)}</strong>
              </div>
            )}
            <div className="flex justify-between text-gray-600">
              <span>Total</span>
              <strong className="text-brand font-bold">{formatCurrency(totalValue)}</strong>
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
      whileHover={{ backgroundColor: "#f8f5f9" }}
      className="transition-colors border-b border-gray-100"
    >
      <td className="p-4 pl-6 font-medium text-xs text-gray-400">#{String(id).slice(0, 5).toUpperCase()}</td>
      <td className="p-4">
        <ProducePhoto src={image} name={product} className="h-14 w-14" />
      </td>
      <td className="p-4 font-bold text-gray-900 text-sm">{product}</td>
      <td className="p-4 text-xs font-semibold text-gray-700">{quantity} {offer.unit || ""}</td>
      <td className="p-4 text-sm text-gray-700">
        {formatCurrency(offerPrice)}
        {offer.counterOfferPrice && <span className="block text-xs font-semibold text-ink">Farmer’s price: {formatCurrency(offer.counterOfferPrice)}</span>}
      </td>
      <td className="p-4 text-sm font-bold text-brand">{formatCurrency(totalValue)}</td>
      <td className="p-4 text-xs text-gray-500">{displayDate}</td>
      <td className="p-4"><StatusBadge status={status} /></td>
      <td className="p-4 pr-6">
        {renderActionButtons()}
        {renderProviderActions()}
      </td>
    </motion.tr>
  );
};

export default BuyersCartTable;