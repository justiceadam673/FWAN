import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { productList } from "../data/productsData";
import FarmersListingCard from "../components/FarmersListingCard";
import { useAuth } from "../../../context/HybridAuthContext";
import { api, subscribeLiveData } from "../../../services/dataService";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const FarmersListings = () => {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [listings, setListings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loadError, setLoadError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { currentUser } = useAuth();

  const [newProduct, setNewProduct] = useState({
    product: "",
    defaultQuantity: "",
    quantity: "",
    price: "",
    tier: "Large",
    description: "",
    harvestDate: "",
  });

  // Fetch listings & calculate sold quantities from offers
  useEffect(() => {
    const fetchListingsWithOffers = () => {
      if (!currentUser) return;

      return subscribeLiveData({ area: "listings", onChange: (items, error) => {
        if (error) {
          setLoadError(error.message || "Failed to load listings.");
          console.error("Error fetching listings:", error);
          toast.error("Failed to load listings. Please try again.");
        } else if (Array.isArray(items)) {
          setLoadError(null);
          setListings(items);
        }
      } });
    };

    const unsubscribe = fetchListingsWithOffers();
    return () => unsubscribe?.();
  }, [currentUser?.uid]);

  const handleProductChange = (product) => {
    const selected = productList[product];
    if (selected) {
      setNewProduct({
        ...newProduct,
        product,
        defaultQuantity: selected.quantity || "",
        quantity: "",
        price: selected.price || "",
      });
    } else {
      setNewProduct({ ...newProduct, product });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "product",
      "quantity",
      "price",
      "tier",
      "description",
      "harvestDate",
    ];

    requiredFields.forEach((field) => {
      if (!newProduct[field]) newErrors[field] = "This field is required.";
    });

    if (newProduct.quantity) {
      if (isNaN(Number(newProduct.quantity))) {
        newErrors.quantity = "Must be a valid number";
      } else if (Number(newProduct.quantity) <= 0) {
        newErrors.quantity = "Quantity must be greater than 0";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddListing = async () => {
    if (!currentUser) {
      toast.error("Please log in to add a listing.");
      return;
    }

    if (!validateForm()) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    setIsLoading(true);

    try {
      let imageUrl = "";

      if (imageFile) {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(imageFile);
        });
        imageUrl = await api.uploads.image(dataUrl);
      }

      const unit = newProduct.defaultQuantity?.split(" ")[1] || "kg";
      const listingData = {
        product: newProduct.product,
        quantity: Number(newProduct.quantity),
        unit,
        price: Number(newProduct.price),
        tier: newProduct.tier,
        description: newProduct.description,
        harvestDate: newProduct.harvestDate,
        image: imageUrl,
        status: "In Stock",
        offers: 0,
      };

      const createdListing = await api.listings.create(listingData);
      setListings((prev) => [createdListing, ...prev]);

      toast.success("New listing created successfully!");
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error("Error adding listing:", error);
      toast.error("Error adding listing. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setNewProduct({
      product: "",
      defaultQuantity: "",
      quantity: "",
      price: "",
      tier: "Large",
      description: "",
      harvestDate: "",
    });
    setImageFile(null);
    setImagePreview(null);
    setErrors({});
  };

  const handleRemoveListing = async (listingId) => {
    try {
      await api.listings.remove(listingId);
      setListings((prev) => prev.filter((item) => item.id !== listingId));
      toast.success("Listing removed successfully!");
    } catch (error) {
      console.error("Error removing listing:", error);
      toast.error("Failed to remove listing. Please try again.");
    }
  };

  // Filter & Search Logic
  const filteredListings = listings.filter((item) => {
    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Sold Out"
        ? (parseFloat(item.quantity?.split(" ")[0]) || 0) <= 0 || item.status === "Sold Out"
        : item.status === filter;

    const matchesSearch = (item.prod || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <main className="w-full max-w-7xl mx-auto space-y-6 font-[Poppins] p-4 md:p-8">
      <Toaster position="top-right" />

      {/* Header Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Manage Produce Listings</h1>
          <p className="text-xs text-gray-500 font-inter mt-0.5">
            Add new harvested produce, track remaining stock, and monitor incoming buyer bids.
          </p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowModal(true)}
          className="bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs py-3 px-5 rounded-2xl flex items-center justify-center gap-2 shadow-md shadow-[#3D8236]/20 transition-all"
        >
          <span className="p-1 rounded-lg bg-white/20">
            <Icon icon="line-md:plus" className="w-4 h-4 text-white" />
          </span>
          <span>New Produce Listing</span>
        </motion.button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
        
        {/* Animated Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {["All", "In Stock", "Sold Out"].map((status) => {
            const isActive = filter === status;
            return (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isActive ? "text-white" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeListingTab"
                    className="absolute inset-0 bg-[#3D8236] rounded-xl shadow-sm"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{status}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Icon
            icon="ri:search-line"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            width={18}
            height={18}
          />
          <input
            type="text"
            placeholder="Search produce name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-xs font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] transition-all"
          />
        </div>

      </div>

      {/* Produce Listings Grid */}
      {loadError && <p role="alert" className="mb-4 text-sm text-red-700">{loadError}</p>}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4"
      >
        {filteredListings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <Icon icon="lucide:package-open" className="mx-auto w-12 h-12 text-gray-300 mb-3" />
            <h3 className="text-gray-800 font-semibold text-base">No listings found</h3>
            <p className="text-gray-400 text-xs mt-1">
              {searchTerm || filter !== "All"
                ? "No produce listings match your filter or search."
                : "You have not uploaded any produce listings yet."}
            </p>
          </div>
        ) : (
          filteredListings.map((item) => (
            <motion.div key={item.id} variants={cardVariants} layout>
              <FarmersListingCard
                id={item.id}
                image={item.image}
                quantityHeader="quantity"
                quantity={item.quantity}
                priceHeader="price"
                price={item.price}
                prodHeader="product"
                prod={item.prod}
                offersHeader="offers"
                offers={item.offers || 0}
                statusHeader="status"
                status={item.status}
                onRemove={() => handleRemoveListing(item.id)}
              />
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Add New Produce Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full border border-gray-100 shadow-2xl space-y-6 my-8"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Add New Produce</h2>
                  <p className="text-xs text-gray-400 font-inter mt-0.5">
                    Fill in produce specifications for buyer marketplace indexing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="p-2 rounded-xl bg-slate-50 text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <Icon icon="line-md:close" width={20} height={20} />
                </button>
              </div>

              {/* Form Grid */}
              <div className="space-y-4 text-xs font-semibold text-gray-700">
                
                {/* Row 1: Product Selection & Quantity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1.5 font-medium text-gray-600">Product Name</label>
                    <select
                      className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-xs text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all"
                      value={newProduct.product}
                      onChange={(e) => handleProductChange(e.target.value)}
                    >
                      <option value="">Select Produce</option>
                      {Object.keys(productList).map((prod) => (
                        <option key={prod} value={prod}>
                          {prod}
                        </option>
                      ))}
                    </select>
                    {errors.product && (
                      <p className="text-red-500 text-[11px] mt-1 font-normal">{errors.product}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-1.5 font-medium text-gray-600">Quantity</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Enter quantity"
                        value={newProduct.quantity}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, quantity: e.target.value })
                        }
                        className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 pl-3.5 pr-14 text-xs text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all"
                      />
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-semibold uppercase text-[10px]">
                        {newProduct.defaultQuantity?.split(" ")[1] || "kg"}
                      </span>
                    </div>
                    {errors.quantity && (
                      <p className="text-red-500 text-[11px] mt-1 font-normal">{errors.quantity}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Price & Harvest Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1.5 font-medium text-gray-600">Price (₦ per unit)</label>
                    <input
                      type="text"
                      placeholder={newProduct.price || "e.g. 1500"}
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, price: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-xs text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all"
                    />
                    {errors.price && (
                      <p className="text-red-500 text-[11px] mt-1 font-normal">{errors.price}</p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-1.5 font-medium text-gray-600">Harvest Date</label>
                    <input
                      type="date"
                      value={newProduct.harvestDate}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, harvestDate: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-xs text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all"
                    />
                    {errors.harvestDate && (
                      <p className="text-red-500 text-[11px] mt-1 font-normal">{errors.harvestDate}</p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block mb-1.5 font-medium text-gray-600">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Provide additional details regarding produce freshness, organic certifications..."
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, description: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-gray-200 rounded-2xl p-3.5 text-xs text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all resize-none"
                  />
                  {errors.description && (
                    <p className="text-red-500 text-[11px] mt-1 font-normal">{errors.description}</p>
                  )}
                </div>

                {/* Row 3: Tier & Image Upload */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                  <div>
                    <label className="block mb-1.5 font-medium text-gray-600">Batch Grade / Tier</label>
                    <select
                      value={newProduct.tier}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, tier: e.target.value })
                      }
                      className="w-full bg-slate-50 border border-gray-200 rounded-2xl py-3 px-3.5 text-xs text-gray-800 focus:outline-none focus:border-[#3D8236] transition-all"
                    >
                      <option value="Large">Large Grade</option>
                      <option value="Medium">Medium Grade</option>
                      <option value="Small">Small Grade</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-1.5 font-medium text-gray-600">Produce Image</label>
                    <div className="relative border-2 border-dashed border-gray-200 hover:border-[#3D8236] rounded-2xl p-4 text-center bg-slate-50/50 transition-all">
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setImageFile(file);
                            setImagePreview(URL.createObjectURL(file));
                          }
                        }}
                      />
                      <Icon icon="ri:image-add-line" className="mx-auto w-6 h-6 text-gray-400 mb-1" />
                      <p className="text-[11px] text-gray-500 font-normal">
                        Click or drag photo to upload
                      </p>
                    </div>

                    {imagePreview && (
                      <div className="relative mt-2 rounded-2xl overflow-hidden border border-gray-100 h-24">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImageFile(null);
                            setImagePreview(null);
                          }}
                          className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                        >
                          <Icon icon="mdi:close" width={14} height={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Modal Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="px-5 py-2.5 rounded-2xl border border-gray-200 text-gray-600 hover:bg-slate-50 text-xs font-semibold transition-all"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  disabled={isLoading}
                  onClick={handleAddListing}
                  className={`px-6 py-2.5 rounded-2xl text-white text-xs font-semibold shadow-md shadow-[#3D8236]/20 flex items-center justify-center gap-2 transition-all ${
                    isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-[#3D8236] hover:bg-[#2c7125]"
                  }`}
                >
                  {isLoading && (
                    <Icon icon="svg-spinners:180-ring-with-bg" width={16} height={16} />
                  )}
                  <span>{isLoading ? "Publishing..." : "Add Listing"}</span>
                </motion.button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
};

export default FarmersListings;