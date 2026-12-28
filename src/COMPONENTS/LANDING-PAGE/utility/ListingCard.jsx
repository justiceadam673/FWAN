import { useState } from "react";
import { Icon } from "@iconify/react";
import Tilt from "../../MOTION/Tilt";
import Produce from "../../GENERAL-UTILITY/Produce";
import { produceGround, produceKind } from "../../../services/produceKind";
import { farmerName, formatPrice, formatQuantity, isSoldOut, listingUnit } from "../../../services/listingView";

const ListingCard = ({ listing, onView, onOffer }) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const soldOut = isSoldOut(listing);
  const unit = listingUnit(listing);
  const hasPhoto = listing.image && !photoFailed;

  return (
    <Tilt className='h-full'>
      <article className='group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-2.5 ring-2 ring-gray-100 transition duration-300 hover:shadow-xl hover:ring-transparent'>
        <button
          type='button'
          onClick={() => onView(listing)}
          aria-label={`View ${listing.prod} from ${farmerName(listing)}`}
          className={`relative block aspect-[5/4] w-full overflow-hidden rounded-[1.5rem] ${soldOut ? "grayscale" : ""}`}
          style={{ background: produceGround[produceKind(listing.prod)] }}
        >
          {hasPhoto ? (
            <img
              src={listing.image}
              alt=''
              loading='lazy'
              onError={() => setPhotoFailed(true)}
              className='h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-110'
            />
          ) : (
            <span className='flex h-full items-center justify-center p-6 transition-transform duration-500 ease-spring group-hover:-rotate-12 group-hover:scale-120'>
              <Produce name={listing.prod} className='h-full w-full' />
            </span>
          )}
          <span className='absolute left-3 top-3 flex gap-2'>
            {soldOut && <span className='rounded-full bg-ink px-3 py-1 text-sm font-semibold text-white'>Sold out</span>}
            {listing.rating > 0 && (
              <span className='flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-bold'>
                <Icon icon='ic:round-star' width={18} height={18} className='text-tomato' />
                {listing.rating}
              </span>
            )}
          </span>
        </button>

        <div className='flex flex-1 flex-col px-3 pb-2 pt-4'>
          <h3 className='text-[22px] font-bold leading-tight'>{listing.prod}</h3>
          <p className='mt-1 truncate text-gray-600'>
            {[farmerName(listing), listing.location].filter(Boolean).join(", ")}
          </p>
          <div className='mt-4 flex flex-wrap items-baseline justify-between gap-x-3'>
            <p>
              <span className={`font-display font-extrabold tracking-tight ${listing.price > 0 ? "text-[22px]" : "text-lg"}`}>{formatPrice(listing.price)}</span>
              {listing.price > 0 && unit && <span className='text-gray-600'> per {unit}</span>}
            </p>
            <p className='text-gray-600'>{soldOut ? "None left" : `${formatQuantity(listing)} left`}</p>
          </div>
          <div className='mt-auto flex gap-2 pt-5'>
            <button type='button' onClick={() => onView(listing)} className='btn-outline flex-1 px-3'>Details</button>
            {!soldOut && (
              <button type='button' onClick={() => onOffer(listing)} className='btn-primary flex-[1.4] px-3'>Make an offer</button>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
};

export const ListingSkeleton = () => (
  <div className='animate-pulse rounded-[2rem] bg-white p-2.5 ring-2 ring-gray-100' aria-hidden='true'>
    <div className='aspect-[5/4] rounded-[1.5rem] bg-gray-100' />
    <div className='space-y-3 px-3 pb-3 pt-5'>
      <div className='h-6 w-1/2 rounded-full bg-gray-100' />
      <div className='h-4 w-2/3 rounded-full bg-gray-100' />
      <div className='h-7 w-1/3 rounded-full bg-gray-100' />
      <div className='h-12 rounded-full bg-gray-100' />
    </div>
  </div>
);

export default ListingCard;
