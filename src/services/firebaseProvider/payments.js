import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentUser } from "./helpers";

export async function config() {
  return { mode: "paystack" };
}

export async function initialize() {
  throw new Error("Firebase payments use the existing Paystack pop-up.");
}

export async function verify() {
  throw new Error("Firebase payments are completed by the existing Paystack pop-up.");
}

export async function mockConfirm() {
  throw new Error("Mock payment confirmation is only available on the Express backend.");
}

export async function payForOffer(offer, { onSuccess, onCancel, onError } = {}) {
  const user = currentUser();
  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || "pk_test_f6...";
  try {
    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: user?.email || offer.buyerEmail || "",
      amount: Number(offer.totalValue || Number(offer.offerPrice) * Number(offer.quantity)) * 100,
      ref: `${Date.now()}`,
      metadata: {
        custom_fields: [{
          display_name: "Buyer",
          variable_name: "buyer_email",
          value: user?.email || offer.buyerEmail || "",
        }],
      },
      callback: async function (response) {
        try {
          await updateDoc(doc(db, "offers", offer.id || offer.docId), {
            paymentStatus: "Paid",
            status: "Paid",
            deliveryStatus: "Processing",
            paymentDate: serverTimestamp(),
          });
          onSuccess?.(response);
        } catch (error) {
          onError?.(error);
        }
      },
      onClose: function () {
        onCancel?.();
      },
    });
    handler.openIframe();
  } catch (error) {
    onError?.(error);
  }
}
