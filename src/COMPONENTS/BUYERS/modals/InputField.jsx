import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const InputField = ({
  inputFor,
  inputId,
  fieldName,
  type = "text",
  className = "",
  initialValue = "",
  onSave, // Optional callback if parent needs to catch saved values
}) => {
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);

  const toggleEdit = () => {
    if (isEditing && onSave) {
      onSave(value);
    }
    setIsEditing((prev) => !prev);
  };

  return (
    <div className="w-full max-w-[483px] font-[Poppins]">
      {/* Label & Toggle Edit Button */}
      <div className="flex justify-between items-center text-sm font-semibold text-gray-800 mb-2">
        <label htmlFor={inputFor || inputId} className="cursor-pointer">
          {fieldName}
        </label>
        
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleEdit}
          type="button"
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all ${
            isEditing
              ? "bg-[#3D8236] text-white shadow-sm shadow-[#3D8236]/20"
              : "bg-slate-100 text-gray-600 hover:text-[#3D8236] hover:bg-emerald-50"
          }`}
        >
          <Icon
            icon={isEditing ? "material-symbols:check-rounded" : "material-symbols:edit-outline"}
            width={16}
            height={16}
          />
          <span>{isEditing ? "Save" : "Edit"}</span>
        </motion.button>
      </div>

      {/* Input Field with Animated State Transitions */}
      <motion.div animate={{ scale: isEditing ? 1.01 : 1 }} transition={{ duration: 0.2 }}>
        <input
          type={type}
          id={inputId || inputFor}
          name={inputId || inputFor}
          value={value}
          disabled={!isEditing}
          onChange={(e) => setValue(e.target.value)}
          className={`w-full py-3 px-4 rounded-2xl text-xs font-medium transition-all duration-200 outline-none ${
            isEditing
              ? "bg-white border-2 border-[#3D8236] ring-4 ring-[#3D8236]/10 text-gray-900 shadow-sm"
              : "bg-slate-50 border border-gray-200 text-gray-600 cursor-not-allowed select-none"
          } ${className}`}
        />
      </motion.div>
    </div>
  );
};

export default InputField;