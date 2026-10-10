import React, { useEffect, useState } from "react";
import BuyersCartTable from "../util/BuyersCartTable";
import { useAuth } from "../../../context/HybridAuthContext";
import { api, payForOffer, subscribeLiveData } from "../../../services/dataService";
import { getBackendState, subscribe as subscribeBackend } from "../../../services/backendManager";
// import { loadScript } from "@paystack/inline-js"; // ✅ Correct import

const BuyersCart = () => {
  const [offers, setOffers] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const { currentUser } = useAuth();
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeProvider, setActiveProvider] = useState(getBackendState().activeProvider);

  useEffect(() => subscribeBackend((state) => setActiveProvider(state.activeProvider)), []);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const unsubscribe = subscribeLiveData({ area: "offers", onChange: (offersData, subscriptionError) => {
      if (subscriptionError) {
        setError(subscriptionError.message);
        setLoading(false);
        return;
      }
      if (!Array.isArray(offersData)) return;
      const normalizedOffers = offersData.map((offer) => ({
        ...offer,
        docId: offer.docId || offer.id,
        date: offer.date ? new Date(offer.date) : new Date(0),
        paymentStatus: offer.paymentStatus || "Pending",
        status: offer.status || "Pending",
        deliveryStatus: offer.deliveryStatus || "Not Started",
      }));

      setOffers(normalizedOffers);
      setError(null);
      setLoading(false);

      const newStatusMap = {};
      normalizedOffers.forEach((item) => {
        newStatusMap[item.id] = item.status;
      });
      setStatusMap(newStatusMap);
    } });

    const checkScreen = () => setIsMobile(window.innerWidth < 1280);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => {
      window.removeEventListener("resize", checkScreen);
      unsubscribe();
    };
  }, [currentUser?.uid]);

  const getSortedOffers = () => {
    const sorted = [...offers].sort((a, b) => {
      switch (sortBy) {
        case "date":
          return (b.date || 0) - (a.date || 0);
        case "price":
          return (
            (parseFloat(b.offerPrice) || 0) - (parseFloat(a.offerPrice) || 0)
          );
        case "status":
          return (a.status || "").localeCompare(b.status || "");
        case "product":
          return (a.product || "")
            .toLowerCase()
            .localeCompare((b.product || "").toLowerCase());
        default:
          return 0;
      }
    });
    return sorted;
  };

  const handleCompletePayment = (offer) => {
    if (
      window.confirm(
        `Confirm payment of ${offer.totalValue} for ${offer.product}?`
      )
    ) {
      setSelectedOffer(offer);
    }
  };

  const closePaymentModal = () => {
    setSelectedOffer(null);
  };

  const runOfferAction = async (action, offer) => {
    try {
      await action(offer.id || offer.docId);
    } catch (error) {
      alert(error.message || "Could not update this offer.");
    }
  };

  const handlePayment = async (offer) => {
    setIsProcessingPayment(true);
    await payForOffer(offer, {
      onSuccess: () => {
        alert("Payment successful! Your order is now being processed.");
        setIsProcessingPayment(false);
        closePaymentModal();
      },
      onCancel: () => setIsProcessingPayment(false),
      onError: (error) => {
        console.error("Payment status update error:", error);
        alert(error.message || "Payment failed. Please try again.");
        setIsProcessingPayment(false);
      },
    });
  };

  const PaymentOverlay = ({ offer, onClose }) => {
    return (
      <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50'>
        <div className='bg-white p-6 rounded-lg w-full max-w-md shadow-xl'>
          <h2 className='text-lg font-semibold mb-4'>Complete Your Payment</h2>
          <div className='flex flex-col gap-4'>
            <button
              onClick={() => handlePayment(offer)}
              className={`bg-green-600 text-white px-4 py-2 rounded ${
                isProcessingPayment ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={isProcessingPayment}
            >
              {isProcessingPayment ? "Processing..." : "Pay Now"}
            </button>
            <button
              onClick={onClose}
              className='text-sm text-gray-500 underline'
            >
              Cancel Payment
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className='p-4 sm:p-6'>
      {loading && <p className="mb-4 text-sm text-gray-500">Loading offers...</p>}
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
      {!loading && !error && offers.length === 0 && <p className="py-10 text-center text-sm text-gray-500">No offers yet.</p>}
      {!isMobile ? (
        <div className='overflow-x-auto rounded-b-xl'>
          <table className='w-full table-auto text-sm'>
            <thead className='bg-gray-100 text-left text-[#888888] font-[poppins]'>
              <tr>
                <th className='p-3 font-normal'>N/S</th>
                <th className='p-3 font-normal'>Image</th>
                <th className='p-3 font-normal'>Product</th>
                <th className='p-3 font-normal'>Quantity</th>
                <th className='p-3 font-normal'>Price Offered</th>
                <th className='p-3 font-normal'>Total Value</th>
                <th className='p-3 font-normal'>Date</th>
                <th className='p-3 font-normal'>Status</th>
                <th className='p-3 font-normal'>Action</th>
              </tr>
            </thead>
            <tbody>
              {getSortedOffers().map((offer) => (
                <BuyersCartTable
                  key={offer.docId}
                  offer={offer}
                  status={offer.status}
                  isMobile={false}
                  onMakeOffer={() => {}}
                  onCompletePayment={() => handleCompletePayment(offer)}
                  activeProvider={activeProvider}
                  onAcceptCounter={(item) => runOfferAction(api.offers.acceptCounter, item)}
                  onCancelOffer={(item) => runOfferAction(api.offers.cancel, item)}
                  onConfirmReceipt={(item) => runOfferAction(api.offers.confirmReceipt, item)}
                />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className='grid gap-4'>
          {getSortedOffers().map((offer) => (
            <BuyersCartTable
              key={offer.docId}
              offer={offer}
              status={offer.status}
              isMobile={true}
              onMakeOffer={() => {}}
              onCompletePayment={() => handleCompletePayment(offer)}
              activeProvider={activeProvider}
              onAcceptCounter={(item) => runOfferAction(api.offers.acceptCounter, item)}
              onCancelOffer={(item) => runOfferAction(api.offers.cancel, item)}
              onConfirmReceipt={(item) => runOfferAction(api.offers.confirmReceipt, item)}
            />
          ))}
        </div>
      )}

      {selectedOffer && (
        <PaymentOverlay
          offer={selectedOffer}
          onClose={closePaymentModal}
        />
      )}
    </div>
  );
};

export default BuyersCart;
