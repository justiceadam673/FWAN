import React from "react";

const FeatureCard = ({ Children, CardHeader, CardParagraph }) => {
  return (
    <div className='group bg-white border border-gray-100 rounded-[24px] p-8 h-full flex flex-col items-start justify-start shadow-sm hover:shadow-xl hover:border-[#3D8236]/30 transition-all duration-300'>
      <div className='mb-6'>{Children}</div>

      <h3 className='text-[20px] lg:text-[22px] poppins-semibold text-[#1E1E1E] mb-3 group-hover:text-[#3D8236] transition-colors duration-300'>
        {CardHeader}
      </h3>

      <p className='text-gray-600 text-[14px] lg:text-[15px] leading-[160%] font-inter'>
        {CardParagraph}
      </p>
    </div>
  );
};

export default FeatureCard;
