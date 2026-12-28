import React, { useEffect, useState } from "react";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

import { farmerName, formatPrice, isSoldOut, listingPhoto } from "../../../services/listingView";
import AddListingModal from "../modals/AddListingModal";
import Logo from "../../../assets/img/fwan.png";
import MakeOffer from "../modals/MakeOffer";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const BuyersCollections = () => {
  const { userData } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const [activeFilter, setActiveFilter] = useState(""); // rating | harvested | notHarvested

  useEffect(() => {
    const fetchListingsAndRatings = async () => {
      try {
        const response = await api.listings.list({ limit: 200 });
        setListings(response.data || []);
        setError(null);
      } catch (error) {
        console.error("Error fetching listings or reviews:", error);
        setError(error.message || "Could not load marketplace listings.");
      } finally {
        setLoading(false);
      }
    };

    fetchListingsAndRatings();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedLetter, activeFilter]);

  if (!userData || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-3">
        <Icon icon="svg-spinners:180-ring-with-bg" className="text-[#3D8236] w-10 h-10" />
        <p className="text-gray-500 font-medium text-sm animate-pulse">Loading catalog...</p>
      </div>
    );
  }

  const filteredProducts = listings
    .filter((item) => {
      const title = item.prod || "";
      const matchesSearch = title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesLetter = selectedLetter
        ? title.toLowerCase().startsWith(selectedLetter.toLowerCase())
        : true;
      return matchesSearch && matchesLetter;
    })
    .sort((a, b) => {
      if (activeFilter === "rating") {
        return b.rating - a.rating;
      } else if (activeFilter === "harvested") {
        return parseFloat(b.price) - parseFloat(a.price);
      } else if (activeFilter === "notHarvested") {
        return (a.prod || "").localeCompare(b.prod || "");
      }
      return 0;
    });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewDetails = (product) => {
    setSelectedProduct({
      ...product,
      name: product.prod,
      farmer: farmerName(product),
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setShowOfferModal(false);
  };

  const handleOpenModal = (product) => {
    setSelectedProduct({
      ...product,
      name: product.prod,
      farmer: farmerName(product),
    });
    setShowModal(false);
    setShowOfferModal(true);
  };

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <main className="w-full font-[Poppins]">
      
      {/* Search & Filter Header Toolbar */}
      <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
        
        {/* Search Bar */}
        <div className="relative w-full md:max-w-md">
          <Icon
            icon="ri:search-line"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Search farm produce (e.g. Tomatoes, Potatoes)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-11 pr-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3D8236] focus:ring-2 focus:ring-[#3D8236]/20 transition-all shadow-sm"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: "rating", label: "Top Rated", icon: "tabler:star" },
            { id: "harvested", label: "Price", icon: "tabler:currency-dollar" },
            { id: "notHarvested", label: "A to Z", icon: "tabler:sort-ascending-letters" },
          ].map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(isActive ? "" : filter.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#3D8236] text-white shadow-md shadow-[#3D8236]/20"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-[#3D8236] hover:text-[#3D8236]"
                }`}
              >
                <Icon icon={filter.icon} width={16} height={16} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

      </section>

      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}

      {/* Main Content Area + Alphabet Index Sidebar */}
      <section className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Product Cards Grid */}
        <div className="flex-1 w-full">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
              <Icon icon="lucide:package-search" className="mx-auto w-12 h-12 text-gray-300 mb-3" />
              <h3 className="text-gray-800 font-semibold text-base">No produce found</h3>
              <p className="text-gray-400 text-xs mt-1">Try resetting your search or letter filter.</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6"
            >
              <AnimatePresence>
                {paginatedProducts.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={cardVariants}
                    layout
                    whileHover={{ y: -4 }}
                    className={`bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between relative ${
                      isSoldOut(item) ? "opacity-75" : ""
                    }`}
                  >
                    {/* Badge: Sold Out Status */}
                    {isSoldOut(item) && (
                      <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10 shadow-sm">
                        Sold Out
                      </span>
                    )}

                    {/* Image Preview Container */}
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <img
                        src={
                          listingPhoto(item).src || Logo
                        }
                        alt={item.prod || "Produce"}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      
                      {/* Title & Farmer Info */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-base text-gray-900 truncate">
                            {item.prod || "Produce Listing"}
                          </h3>
                          <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold shrink-0">
                            <Icon icon="iconamoon:star-fill" width={14} height={14} />
                            <span>{item.rating || 0}</span>
                          </div>
                        </div>

                        <p className="text-xs text-gray-400 font-inter truncate">
                          Grower: <span className="text-gray-600 font-medium">{farmerName(item)}</span>
                        </p>
                      </div>

                      {/* Stock Quantity & Unit Price */}
                      <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-2xl text-xs">
                        <div>
                          <p className="text-gray-400">Remaining</p>
                          <p
                            className={`font-semibold mt-0.5 ${
                              isSoldOut(item) ? "text-red-500" : "text-gray-800"
                            }`}
                          >
                            {isSoldOut(item) ? "Out of Stock" : item.quantity}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400">Price / Unit</p>
                          <p className="font-bold text-[#3D8236] mt-0.5">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col gap-2 mt-1">
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleViewDetails(item)}
                          className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-xs hover:border-[#3D8236] hover:text-[#3D8236] transition-colors"
                        >
                          View Details
                        </motion.button>

                        {!isSoldOut(item) && (
                          <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleOpenModal(item)}
                            className="w-full py-2.5 rounded-xl bg-[#3D8236] hover:bg-[#2c7125] text-white font-semibold text-xs shadow-md shadow-[#3D8236]/20 transition-all"
                          >
                            Make an Offer
                          </motion.button>
                        )}
                      </div>

                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Pagination Bar */}
          {filteredProducts.length > itemsPerPage && (
            <div className="flex items-center justify-between pt-8 border-t border-gray-100 mt-8">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  currentPage === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-[#3D8236] text-white hover:bg-[#2c7125]"
                }`}
              >
                Previous
              </button>

              <span className="text-xs text-gray-500 font-medium">
                Page <span className="text-gray-900 font-bold">{currentPage}</span> of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  currentPage === totalPages
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-[#3D8236] text-white hover:bg-[#2c7125]"
                }`}
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Alphabet Sidebar Index (Desktop) */}
        <aside className="hidden lg:flex flex-col items-center bg-white p-2.5 border border-gray-100 rounded-2xl shadow-sm sticky top-24 shrink-0 max-h-[80vh] overflow-y-auto">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
            Index
          </span>
          <div className="flex flex-col gap-1">
            {alphabet.map((letter) => {
              const isSelected = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(isSelected ? "" : letter)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-[#3D8236] text-white shadow-sm"
                      : "text-gray-500 hover:text-[#3D8236] hover:bg-emerald-50"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          {selectedLetter && (
            <button
              onClick={() => setSelectedLetter("")}
              className="mt-3 text-[10px] font-bold text-red-500 hover:underline"
            >
              Clear
            </button>
          )}
        </aside>

      </section>

      {/* Modals */}
      {showModal && selectedProduct && (
        <AddListingModal
          product={{ ...selectedProduct, id: selectedProduct.id }}
          onClose={handleCloseModal}
          onOff={handleCloseModal}
          onMakeOffer={() => setShowOfferModal(true)}
          hideContent={showOfferModal}
        />
      )}
      {showOfferModal && selectedProduct && (
        <MakeOffer
          product={selectedProduct}
          onOff={() => setShowOfferModal(false)}
        />
      )}

    </main>
  );
};

export default BuyersCollections;