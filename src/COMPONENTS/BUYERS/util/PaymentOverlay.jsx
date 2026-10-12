import React from "react";
import { PaystackButton } from "react-paystack";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const PaymentOverlay = ({ email, amount, onClose }) => {
  const publicKey = "pk_test_f635f526efd6eec9028ffb64f9692db3a8189d89"; // Replace with your Paystack public key

  const componentProps = {
    email,
    amount: (Number(amount) || 0) * 100, // Paystack uses kobo
    metadata: {
      custom_fields: [
        {
          display_name: "Buyer",
          variable_name: "buyer_email",
          value: email || "N/A",
        },
      ],
    },
    publicKey,
    text: "Pay Securely Now",
    onSuccess: (response) => {
      toast.success("Payment Successful!");
      if (onClose) onClose(response);
    },
    onClose: () => {
      toast("Payment window closed.");
      if (onClose) onClose();
    },
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm font-[Poppins]">
        
        {/* Backdrop Click Handler */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-gray-100 relative z-10 space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Complete Your Payment</h2>
              <p className="text-xs text-gray-400 font-inter mt-0.5">
                Secured via Paystack gateway encryption.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-50 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <Icon icon="mdi:close" width={20} height={20} />
            </button>
          </div>

          {/* Amount Breakdown Summary */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-gray-100 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Buyer Email:</span>
              <span className="font-semibold text-gray-800">{email || "N/A"}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-200/60">
              <span className="text-gray-600 font-medium">Total Amount:</span>
              <span className="text-base font-bold text-[#3D8236]">
                ₦{Number(amount || 0).toLocaleString("en-NG", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Paystack Button & Cancel Actions */}
          <div className="flex flex-col gap-3 pt-2">
            <div className="w-full">
              <PaystackButton
                {...componentProps}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs shadow-md shadow-[#3D8236]/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-600 hover:bg-slate-50 text-xs font-semibold transition-all"
            >
              Cancel Payment
            </motion.button>
          </div>

          {/* Security Footer Badge */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 pt-1">
            <Icon icon="solar:shield-check-bold" className="text-[#3D8236]" width={16} height={16} />
            <span>256-bit Encrypted Secure Checkout</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PaymentOverlay;