import { useState } from "react";
import { Icon } from "@iconify/react";
import {
  farmerName,
  formatPrice,
  formatQuantity,
  isSoldOut,
  listingPhoto,
  listingUnit,
} from "../../../services/listingView";

const ListingCard = ({ listing, onView, onOffer }) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photo = listingPhoto(listing);
  const soldOut = isSoldOut(listing);
  const unit = listingUnit(listing);
  const hasPhoto = photo.src && !photoFailed;

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-[20px] border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-lg'>
      <button
        type='button'
        onClick={() => onView(listing)}
        aria-label={`View ${listing.prod} from ${farmerName(listing)}`}
        className='relative block aspect-[4/3] w-full overflow-hidden bg-[#eef4ec]'
      >
        {hasPhoto ? (
          <img
            src={photo.src}
            alt=''
            loading='lazy'
            onError={() => setPhotoFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${soldOut ? "grayscale" : ""}`}
          />
        ) : (
          <span className='flex h-full items-center justify-center text-[#3D8236]/50'>
            <Icon icon='ri:plant-line' width={48} height={48} />
          </span>
        )}
        {soldOut && (
          <span className='absolute left-3 top-3 rounded-full bg-[#1E1E1E] px-3 py-1 text-xs font-medium text-white'>
            Sold out
          </span>
        )}
        {hasPhoto && photo.isSample && (
          <span className='absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-0.5 text-[11px] text-gray-600'>
            Sample photo
          </span>
        )}
      </button>

      <div className='flex flex-1 flex-col p-4 md:p-5'>
        <div className='flex items-start justify-between gap-2'>
          <h3 className='poppins-semibold text-[17px] leading-snug text-[#1E1E1E]'>{listing.prod}</h3>
          {listing.rating > 0 && (
            <span className='flex shrink-0 items-center gap-1 text-sm text-gray-700'>
              <Icon icon='ic:round-star' className='text-amber-500' width={16} height={16} />
              {listing.rating}
            </span>
          )}
        </div>
        <p className='mt-1 truncate text-sm text-gray-600'>
          {[farmerName(listing), listing.location].filter(Boolean).join(", ")}
        </p>

        <p className='mt-4 text-[20px] font-semibold text-[#3D8236]'>
          {formatPrice(listing.price)}
          {listing.price > 0 && unit && <span className='text-sm font-normal text-gray-600'> per {unit}</span>}
        </p>
        <p className='mt-0.5 text-sm text-gray-600'>
          {soldOut ? "None left" : `${formatQuantity(listing)} available`}
        </p>

        <div className='mt-auto flex gap-2 pt-5'>
          <button
            type='button'
            onClick={() => onView(listing)}
            className='min-h-11 flex-1 rounded-xl border border-gray-300 px-3 text-sm font-medium text-[#1E1E1E] transition-colors hover:border-[#3D8236] hover:text-[#3D8236]'
          >
            Details
          </button>
          {!soldOut && (
            <button
              type='button'
              onClick={() => onOffer(listing)}
              className='min-h-11 flex-1 rounded-xl bg-[#3D8236] px-3 text-sm font-medium text-white transition-colors hover:bg-[#2c7125]'
            >
              Make an offer
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export const ListingSkeleton = () => (
  <div className='animate-pulse overflow-hidden rounded-[20px] border border-gray-200 bg-white' aria-hidden='true'>
    <div className='aspect-[4/3] bg-gray-100' />
    <div className='space-y-3 p-5'>
      <div className='h-4 w-1/2 rounded bg-gray-100' />
      <div className='h-3 w-2/3 rounded bg-gray-100' />
      <div className='h-6 w-1/3 rounded bg-gray-100' />
      <div className='h-11 rounded-xl bg-gray-100' />
    </div>
  </div>
);

export default ListingCard;
