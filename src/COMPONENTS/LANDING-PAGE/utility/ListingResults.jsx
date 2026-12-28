import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";
import ListingCard, { ListingSkeleton } from "./ListingCard";
import ListingModal from "../../BUYERS/modals/AddListingModal";
import MakeOffer from "../../BUYERS/modals/MakeOffer";
import { useAuth } from "../../../context/HybridAuthContext";
import { farmerName } from "../../../services/listingView";

const gridClass = "grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-6";

/** Listing cards plus their loading, error and empty states and both dialogs. */
const ListingResults = ({ items, loading, error, wakingUp, onRetry, skeletons = 6, empty }) => {
  const [viewing, setViewing] = useState(null);
  const [offering, setOffering] = useState(null);
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const startOffer = (listing) => {
    if (!user) {
      toast.info("Sign in as a buyer to make an offer.");
      navigate("/buyersignin", { state: { from: location } });
      return;
    }
    if (role !== "buyer") {
      toast.info("Only buyer accounts can make offers.");
      return;
    }
    setViewing(null);
    setOffering(listing);
  };

  if (loading) {
    return (
      <div role='status'>
        <p className='mb-5 text-center font-medium text-gray-600'>
          {wakingUp ? "Opening the market. This can take up to a minute." : "Loading produce…"}
        </p>
        <div className={gridClass}>
          {Array.from({ length: skeletons }, (_, index) => <ListingSkeleton key={index} />)}
        </div>
      </div>
    );
  }

  if (error && !items.length) {
    return (
      <div role='alert' className='rounded-3xl bg-pink px-6 py-14 text-center'>
        <p className='font-display text-xl font-bold tracking-tight'>We couldn’t load the listings</p>
        <p className='mt-2 text-lg'>Check your connection, then try again.</p>
        <button
          type='button'
          onClick={onRetry}
          className='btn-primary mt-5'
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      {items.length ? (
        <div className={gridClass}>
          <AnimatePresence mode='popLayout'>
            {items.map((listing, index) => (
              <motion.div
                key={listing.id}
                layout='position'
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 170, damping: 21, delay: (index % 3) * 0.07, layout: { type: "spring", stiffness: 260, damping: 28 } }}
              >
                <ListingCard listing={listing} onView={setViewing} onOffer={startOffer} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        empty
      )}

      {viewing && (
        <ListingModal
          product={{ ...viewing, name: viewing.prod, farmer: farmerName(viewing) }}
          onClose={() => setViewing(null)}
          onMakeOffer={() => startOffer(viewing)}
        />
      )}
      {offering && <MakeOffer product={offering} onOff={() => setOffering(null)} />}
    </>
  );
};

export default ListingResults;
