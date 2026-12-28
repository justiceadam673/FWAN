import { Link } from "react-router-dom";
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
      <div className='fixed inset-0 bg-black/70  flex justify-center items-center z-50'>
        <div role='dialog' aria-modal='true' aria-labelledby='pay-title' className='m-4 w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8'>
          <h2 id='pay-title' className='text-2xl font-bold'>Complete your payment</h2>
          <p className='mt-3 text-gray-700'>
            {offer.product}: <strong>₦{(Number(offer.totalValue) || 0).toLocaleString("en-NG")}</strong>
          </p>
          <div className='mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
            <button type='button' onClick={onClose} className='btn-outline'>Cancel</button>
            <button type='button' onClick={() => handlePayment(offer)} disabled={isProcessingPayment} className='btn-primary'>
              {isProcessingPayment ? "Processing…" : "Pay now"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <h1 className="mb-6 text-[28px] font-bold leading-tight md:text-4xl">Your offers and orders</h1>
      {loading && <p className="mb-4 text-sm text-gray-500">Loading offers...</p>}
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
      {!loading && !error && offers.length === 0 && (
        <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center">
          <p className="text-lg font-semibold">You haven’t made an offer yet</p>
          <p className="mt-1 text-gray-600">Find something fresh and name your price.</p>
          <Link to="/buyersoverview" className="btn-primary mt-5">Browse the market</Link>
        </div>
      )}
      {offers.length === 0 ? null : !isMobile ? (
        <div className='overflow-x-auto rounded-3xl border border-gray-200 bg-white'>
          <table className='w-full table-auto text-sm'>
            <thead className='bg-gray-50 text-left text-gray-600'>
              <tr>
                <th className='p-4 font-medium'>Order</th>
                <th className='p-4 font-medium'>Image</th>
                <th className='p-4 font-medium'>Product</th>
                <th className='p-4 font-medium'>Quantity</th>
                <th className='p-4 font-medium'>Your price</th>
                <th className='p-4 font-medium'>Total</th>
                <th className='p-4 font-medium'>Date</th>
                <th className='p-4 font-medium'>Status</th>
                <th className='p-4 font-medium'>Action</th>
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
