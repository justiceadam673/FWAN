import React, { useState, useEffect, useCallback } from "react";
import Star from "../../../assets/img/star.png";
import { Icon } from "@iconify/react";
import Logo from "../../../assets/img/fwan.png";
import MakeOffer from "../modals/MakeOffer";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { farmerName, formatDate, formatPrice, isSoldOut, listingPhoto } from "../../../services/listingView";

const AddListingModal = ({ onClose, onMakeOffer, product }) => {
  const [makeOffer, setMakeOffer] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hasReviewed, setHasReviewed] = useState(false);
  const [allReviews, setAllReviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const { currentUser: user } = useAuth();

  // Define fetchReviews first using useCallback so hooks below can safely reference it
  const fetchReviews = useCallback(async () => {
    if (!product?.id) return;
    try {
      const reviews = await api.listings.reviews(product.id);
      setAllReviews(reviews || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  }, [product?.id]);

  // Check if user has already reviewed
  useEffect(() => {
    if (!user || !product?.id) {
      setHasReviewed(false);
      return;
    }
    let cancelled = false;
    api.listings
      .reviews(product.id)
      .then((reviews) => {
        if (!cancelled && Array.isArray(reviews)) {
          setHasReviewed(
            reviews.some((review) => (review.uid || review.userId) === user.uid)
          );
        }
      })
      .catch((error) => console.error("Error loading reviews:", error));
    return () => {
      cancelled = true;
    };
  }, [product?.id, user?.uid]);

  // Load reviews on mount or when fetchReviews updates
  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleAddReview = async () => {
    if (!user) {
      toast.error("Please log in to add a review.");
      return;
    }

    if (hasReviewed) {
      toast.error("You’ve already submitted a review.");
      return;
    }

    if (rating === 0) {
      toast.error("Please select a star rating.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please enter your review comment.");
      return;
    }

    if (submitting) return;
    setSubmitting(true);

    try {
      await api.listings.addReview(product.id, { rating, comment });
      await fetchReviews();

      toast.success("Review submitted successfully!");
      setShowReviewForm(false);
      setHasReviewed(true);
      setRating(0);
      setComment("");
    } catch (error) {
      console.error("Error submitting review:", error);
      toast.error("Something went wrong while submitting the review.");
    } finally {
      setSubmitting(false);
    }
  };

  const getStarColor = (starValue) => {
    if (starValue <= 2) return "#EF4444"; // red
    if (starValue === 3) return "#F59E0B"; // orange
    return "#10B981"; // green
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 bg-black/65 backdrop-blur-sm overflow-y-auto font-[Poppins]">
        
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
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-white rounded-3xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 space-y-6 shadow-2xl border border-gray-100 my-8"
        >
          {/* Header Navigation */}
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <img src={Logo} alt="Logo" className="h-8 object-contain" />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 text-gray-700 hover:bg-slate-100 font-semibold text-xs transition-colors"
            >
              <Icon icon="ep:back" width={18} height={18} className="text-[#3D8236]" />
              <span>Back to listings</span>
            </motion.button>
          </div>

          {/* Product Overview Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Product Image */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-slate-50 border border-gray-100 h-[320px]">
              <img
                src={listingPhoto(product).src || Logo}
                alt={product?.name || "Product"}
                className={`w-full h-full ${listingPhoto(product).src ? "object-cover" : "object-contain p-16 opacity-40"}`}
              />
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {product?.name}
                </h2>
                <div className="flex items-center gap-2 mt-1 text-xs font-semibold text-gray-600">
                  <span>{farmerName(product)}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                    <img src={Star} alt="Star" className="w-3.5 h-3.5" />
                    <span>{product?.rating || "No ratings yet"}</span>
                  </div>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-gray-100 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-50 text-[#3D8236]">
                    <Icon icon="weui:location-outlined" width={20} height={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 font-medium">Location</p>
                    <p className="font-bold text-gray-800 truncate">{product?.location || "Ask the farmer"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-50 text-[#3D8236]">
                    <Icon icon="formkit:date" width={18} height={18} />
                  </div>
                  <div>
                    <p className="text-gray-400 font-medium">Harvest Date</p>
                    <p className="font-bold text-gray-800">{formatDate(product?.harvestDate) || "Ask the farmer"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-50 text-[#3D8236]">
                    <Icon icon="ph:package-light" width={20} height={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 font-medium">Grade</p>
                    <p className="font-bold text-gray-800">{product?.tier || "Not given"}</p>
                  </div>
                </div>
              </div>

              {/* Quantity & Price Row */}
              <div className="flex items-center justify-between bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
                <div>
                  <p className="text-xs text-gray-400 font-medium">Quantity in Stock</p>
                  <p className="text-base font-bold text-gray-900 mt-0.5">{product?.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-medium">Unit Price</p>
                  <p className="text-base font-bold text-[#3D8236] mt-0.5">{formatPrice(product?.price)}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Description</h3>
                <p className="text-xs text-gray-600 font-inter leading-relaxed">
                  {product?.description || "The farmer hasn’t added a description."}
                </p>
              </div>

              {/* CTA Button */}
              {!isSoldOut(product) && (
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => (onMakeOffer ? onMakeOffer() : setMakeOffer(true))}
                className="w-full py-3.5 bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs rounded-2xl shadow-md shadow-[#3D8236]/20 transition-all flex items-center justify-center gap-2"
              >
                <Icon icon="solar:cart-large-minimalistic-broken" width={18} height={18} />
                <span>Make an Offer</span>
              </motion.button>
              )}
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="pt-4 border-t border-gray-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Customer Reviews</h3>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowReviewForm(!showReviewForm)}
                disabled={hasReviewed}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  hasReviewed
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-emerald-50 text-[#3D8236] border border-emerald-200 hover:bg-emerald-100"
                }`}
              >
                <Icon icon="material-symbols-light:add-rounded" width={18} height={18} />
                <span>{hasReviewed ? "Review Submitted" : "Add Review"}</span>
              </motion.button>
            </div>

            {/* Review Form Drawer */}
            <AnimatePresence>
              {showReviewForm && !hasReviewed && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-50 p-4 rounded-2xl border border-gray-100 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-600">Select Rating:</span>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <img
                          key={star}
                          src={Star}
                          alt={`${star} star`}
                          className="w-6 h-6 cursor-pointer transition-transform hover:scale-110"
                          style={{
                            opacity: star <= rating ? 1 : 0.3,
                            filter: `drop-shadow(0 0 2px ${getStarColor(star)})`,
                          }}
                          onClick={() => setRating(star)}
                        />
                      ))}
                    </div>
                  </div>

                  <textarea
                    placeholder="Write your review about product freshness, delivery speed..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all resize-none"
                    rows={3}
                  />

                  <div className="flex justify-end">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={submitting}
                      onClick={handleAddReview}
                      className={`px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-sm transition-all ${
                        submitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#3D8236] hover:bg-[#2c7125]"
                      }`}
                    >
                      {submitting ? "Submitting..." : "Submit Review"}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reviews List */}
            <div className="space-y-3">
              {allReviews.length > 0 ? (
                allReviews.map((review, index) => (
                  <div key={index} className="bg-slate-50/70 border border-gray-100 rounded-2xl p-4 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-gray-900 text-xs">{review.reviewer || "Buyer"}</h4>
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating || 5)].map((_, i) => (
                          <img
                            key={i}
                            src={Star}
                            alt="star"
                            className="w-3.5 h-3.5"
                            style={{
                              filter: `drop-shadow(0 0 2px ${getStarColor(review.rating)})`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400">{review.date || "Recent"}</p>
                    <p className="text-xs text-gray-700 font-inter">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-400 text-center py-6">No customer reviews yet.</p>
              )}
            </div>
          </div>

          {/* Make Offer Modal Sub-overlay */}
          {makeOffer && (
            <MakeOffer product={product} onOff={() => setMakeOffer(false)} />
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddListingModal;