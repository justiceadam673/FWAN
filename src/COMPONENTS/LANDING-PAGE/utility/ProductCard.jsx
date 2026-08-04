import React from "react";
import { Icon } from "@iconify/react";

const ProductCard = ({ title, image, seller, rating, quantity, price }) => {
  return (
    <div className='group bg-white border border-gray-100 rounded-[24px] overflow-hidden p-4 shadow-sm hover:shadow-xl hover:border-[#3D8236]/30 transition-all duration-300 flex flex-col h-full'>
      {/* Image Container */}
      <div className='relative w-full h-[200px] lg:h-[220px] bg-[#f8faf8] rounded-[18px] overflow-hidden mb-4 flex items-center justify-center'>
        <img
          src={image}
          alt={title}
          className='w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500 ease-out'
        />
        <div className='absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm'>
          <Icon
            icon='ic:round-star'
            className='text-yellow-500'
            width={16}
            height={16}
          />
          <span className='text-xs font-semibold text-black'>{rating}</span>
        </div>
      </div>

      {/* Card Details */}
      <div className='flex flex-col flex-grow px-2'>
        <div className='flex justify-between items-start mb-1'>
          <h3 className='text-[18px] lg:text-[20px] poppins-semibold text-[#1E1E1E] group-hover:text-[#3D8236] transition-colors'>
            {title}
          </h3>
          <span className='text-xs font-medium text-[#3D8236] bg-[#3D8236]/10 px-2.5 py-0.5 rounded-md'>
            {quantity}
          </span>
        </div>

        <p className='text-xs text-gray-500 mb-4 font-inter'>
          Farmer: <span className='text-gray-800 font-medium'>{seller}</span>
        </p>

        {/* Footer Price & Action */}
        <div className='mt-auto flex justify-between items-center pt-3 border-t border-gray-100'>
          <div>
            <span className='text-xs text-gray-400 block'>Price</span>
            <span className='text-[18px] lg:text-[20px] font-bold text-[#3D8236]'>
              {price}
            </span>
          </div>

          <button className='w-10 h-10 rounded-full bg-[#3D8236] text-white flex items-center justify-center hover:bg-[#2c7125] transition-colors shadow-sm'>
            <Icon icon='uil:shopping-bag' width={20} height={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
