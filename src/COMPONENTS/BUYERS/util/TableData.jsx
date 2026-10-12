import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import MakeOffer from "../modals/MakeOffer";
import { motion, AnimatePresence } from "framer-motion";

const TableData = ({ product, data = [], filterStatus }) => {
  const generateInitialStatuses = () => {
    const options = ["Accepted", "Pending", "Rejected"];
    return data.reduce((acc, item) => {
      const randomStatus = options[Math.floor(Math.random() * options.length)];
      acc[item.id] = randomStatus;
      return acc;
    }, {});
  };

  const [statusMap, setStatusMap] = useState({});
  const [makeOffer, setMakeOffer] = useState(false);

  useEffect(() => {
    setStatusMap(generateInitialStatuses());
  }, [data]);

  const handleStatusChange = (id, newStatus) => {
    setStatusMap((prev) => ({
      ...prev,
      [id]: newStatus,
    }));
  };

  // Filter data based on filterStatus prop from parent component
  const filteredData = data.filter((item) => {
    if (!filterStatus || filterStatus === "All") return true;
    return statusMap[item.id] === filterStatus;
  });

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Rejected":
        return "bg-red-50 text-red-600 border-red-200";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  return (
    <div className="font-[Poppins]">
      {/* Desktop Table View */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="hidden xl:block bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-gray-500 font-semibold border-b border-gray-100 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-4 px-6 pl-8">Farmer</th>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Quantity</th>
                <th className="py-4 px-6">Price Offered</th>
                <th className="py-4 px-6">Total Value</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 pr-8">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-gray-400 text-xs">
                    No offers found matching this filter.
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => {
                  const numericPrice = parseInt((item.price || "0").toString().replace(/[^0-9]/g, ""));
                  const numericQuantity = parseInt((item.quantity || "0").toString().replace(/[^0-9]/g, ""));
                  const totalValue = numericPrice * numericQuantity;
                  const currentStatus = statusMap[item.id] || "Pending";

                  return (
                    <motion.tr
                      key={item.id}
                      variants={itemVariants}
                      whileHover={{ backgroundColor: "#F8FAFC" }}
                      className="transition-colors"
                    >
                      <td className="py-4 px-6 pl-8 font-bold text-gray-900">{item.farmer}</td>
                      <td className="py-4 px-6 font-semibold text-gray-700">{item.name}</td>
                      <td className="py-4 px-6 text-xs text-gray-600">{item.quantity}</td>
                      <td className="py-4 px-6 text-xs text-gray-600">{item.price}</td>
                      <td className="py-4 px-6 text-sm font-bold text-[#3D8236]">
                        ₦{totalValue.toLocaleString()}
                      </td>
                      <td className="py-4 px-6 text-xs text-gray-500">{item.harvestDate}</td>
                      
                      <td className="py-4 px-6">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(currentStatus)}`}>
                          {currentStatus}
                        </span>
                      </td>

                      <td className="py-4 px-6 pr-8">
                        {currentStatus === "Accepted" ? (
                          <div className="bg-[#3D8236]/10 text-[#3D8236] font-semibold w-fit px-3 py-1.5 rounded-xl text-xs border border-[#3D8236]/20">
                            Completed Offer
                          </div>
                        ) : currentStatus === "Rejected" ? (
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setMakeOffer(true)}
                            className="border border-gray-200 hover:border-gray-400 bg-slate-50 text-gray-700 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all"
                          >
                            Make More Offer
                          </motion.button>
                        ) : (
                          <div className="flex gap-2 items-center">
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => handleStatusChange(item.id, "Accepted")}
                              className="border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-[#3D8236] px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                            >
                              <Icon icon="fluent-mdl2:accept" width={14} height={14} />
                              <span>Accept</span>
                            </motion.button>
                            <span className="text-gray-300 text-xs">or</span>
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => handleStatusChange(item.id, "Rejected")}
                              className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                            >
                              <Icon icon="iconamoon:trash" width={14} height={14} />
                              <span>Reject</span>
                            </motion.button>
                          </div>
                        )}
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Mobile & Tablet Card View */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="xl:hidden grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {filteredData.length === 0 ? (
          <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-gray-100 text-gray-400 text-xs">
            No offers found matching this filter.
          </div>
        ) : (
          filteredData.map((item) => {
            const numericPrice = parseInt((item.price || "0").toString().replace(/[^0-9]/g, ""));
            const numericQuantity = parseInt((item.quantity || "0").toString().replace(/[^0-9]/g, ""));
            const totalValue = numericPrice * numericQuantity;
            const currentStatus = statusMap[item.id] || "Pending";

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{item.name}</h3>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">Farmer: {item.farmer}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(currentStatus)}`}>
                    {currentStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-gray-100">
                  <div>
                    <p className="text-gray-400">Quantity</p>
                    <p className="font-semibold text-gray-800 mt-0.5">{item.quantity}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Price Offered</p>
                    <p className="font-semibold text-gray-800 mt-0.5">{item.price}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Total Value</p>
                    <p className="font-bold text-[#3D8236] mt-0.5">₦{totalValue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Date</p>
                    <p className="font-medium text-gray-700 mt-0.5">{item.harvestDate}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  {currentStatus === "Accepted" ? (
                    <div className="bg-[#3D8236]/10 text-[#3D8236] font-semibold text-center py-2.5 rounded-2xl text-xs border border-[#3D8236]/20">
                      Completed Offer
                    </div>
                  ) : currentStatus === "Rejected" ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setMakeOffer(true)}
                      className="w-full bg-slate-50 border border-gray-200 text-gray-700 py-2.5 rounded-2xl text-xs font-semibold"
                    >
                      Make More Offer
                    </motion.button>
                  ) : (
                    <div className="flex gap-2">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleStatusChange(item.id, "Accepted")}
                        className="flex-1 bg-emerald-50 border border-emerald-200 text-[#3D8236] py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Icon icon="fluent-mdl2:accept" width={14} height={14} />
                        <span>Accept</span>
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleStatusChange(item.id, "Rejected")}
                        className="flex-1 bg-red-50 border border-red-200 text-red-600 py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <Icon icon="iconamoon:trash" width={14} height={14} />
                        <span>Reject</span>
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* Make Offer Modal */}
      <AnimatePresence>
        {makeOffer && (
          <MakeOffer product={product} onOff={() => setMakeOffer(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default TableData;