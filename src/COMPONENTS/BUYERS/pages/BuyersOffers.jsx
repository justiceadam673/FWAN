import React, { useState } from "react";
import Select from "react-select";
import TableData from "../util/TableData";
import { farmData } from "../data/FarmData"; // Update path as needed
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const Test = () => {
  const [selectedOption, setSelectedOption] = useState(null);

  const options = [
    { value: "All", label: "All Statuses" },
    { value: "Accepted", label: "Accepted" },
    { value: "Pending", label: "Pending" },
    { value: "Rejected", label: "Rejected" },
  ];

  const handleChange = (option) => {
    setSelectedOption(option);
  };

  // Custom styles for react-select to fit the modern glassmorphic theme
  const customSelectStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "#F8FAFC",
      borderColor: state.isFocused ? "#3D8236" : "#E2E8F0",
      borderRadius: "1rem",
      padding: "2px 4px",
      boxShadow: state.isFocused ? "0 0 0 3px rgba(61, 130, 54, 0.1)" : "none",
      "&:hover": {
        borderColor: "#3D8236",
      },
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? "#3D8236"
        : state.isFocused
        ? "#F1F5F9"
        : "white",
      color: state.isSelected ? "white" : "#1E293B",
      fontSize: "12px",
      fontWeight: "500",
      cursor: "pointer",
    }),
    valueContainer: (provided) => ({
      ...provided,
      fontSize: "12px",
      fontWeight: "600",
      color: "#334155",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "#334155",
    }),
  };

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mx-auto space-y-8 font-[Poppins] p-4 md:p-8"
    >
      
      {/* Hero Greeting Card */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm"
      >
        <div className="space-y-1.5">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
            Welcome, Grace! 👋
          </h1>
          <p className="text-xs md:text-sm text-gray-500 font-inter">
            Good to see you again! Let’s explore and track your farm produce listings.
          </p>
        </div>

        {/* User Initials Avatar Badge */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#3D8236] font-bold text-lg shadow-sm">
            SG
          </div>
        </div>
      </motion.div>

      {/* Offers Section Header */}
      <motion.div variants={itemVariants}>
        <h3 className="text-gray-900 text-lg md:text-xl font-bold">
          Offers Overview
        </h3>
      </motion.div>

      {/* Browse Listings Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 space-y-6"
      >
        {/* Header & Status Filter Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-gray-900">
              Browse Listings
            </h3>
            <p className="text-xs text-gray-500 font-inter mt-0.5">
              View and filter available farm produce marketplace offers.
            </p>
          </div>

          <div className="w-full sm:w-56">
            <Select
              value={selectedOption}
              onChange={handleChange}
              options={options}
              placeholder="Select Status"
              styles={customSelectStyles}
              isClearable
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <TableData data={farmData} filterStatus={selectedOption?.value} />
        </div>
      </motion.div>

    </motion.main>
  );
};

export default Test;