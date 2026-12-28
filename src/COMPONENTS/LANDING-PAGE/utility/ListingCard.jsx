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

// Listings without a photo get a produce colour, the same one each time.
const tints = ["bg-[#cfe3c3] text-[#2c6327]", "bg-[#f8dda0] text-[#8a5a00]", "bg-[#f3c6b5] text-[#97361b]", "bg-[#dccbe0] text-[#643a70]"];
const tintFor = (name = "") => tints[[...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % tints.length];

const ListingCard = ({ listing, onView, onOffer }) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photo = listingPhoto(listing);
  const soldOut = isSoldOut(listing);
  const unit = listingUnit(listing);
  const hasPhoto = photo.src && !photoFailed;

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-lg'>
      <button
        type='button'
        onClick={() => onView(listing)}
        aria-label={`View ${listing.prod} from ${farmerName(listing)}`}
        className={`relative block w-full overflow-hidden min-[480px]:aspect-[4/3] ${hasPhoto ? "aspect-[4/3]" : "aspect-[5/2]"} ${tintFor(listing.prod)}`}
      >
        {hasPhoto ? (
          <img
            src={photo.src}
            alt=''
            loading='lazy'
            onError={() => setPhotoFailed(true)}
            className={`h-full w-full scale-105 object-cover transition-transform duration-500 group-hover:scale-110 ${soldOut ? "grayscale" : ""}`}
          />
        ) : (
          <span className='flex h-full flex-col items-center justify-center gap-2'>
            <Icon icon='ri:plant-line' width={64} height={64} />
            <span className='text-sm font-medium'>No photo yet</span>
          </span>
        )}
        {soldOut && (
          <span className='absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-sm font-medium text-white'>
            Sold out
          </span>
        )}
        {hasPhoto && photo.isSample && (
          <span className='absolute bottom-3 right-3 rounded-md bg-white/90 px-2 py-0.5 text-xs text-gray-700'>
            Sample photo
          </span>
        )}
      </button>

      <div className='flex flex-1 flex-col p-5'>
        <div className='flex items-start justify-between gap-2'>
          <h3 className='text-lg font-semibold leading-snug'>{listing.prod}</h3>
          {listing.rating > 0 && (
            <span className='flex shrink-0 items-center gap-1 font-medium text-gray-700'>
              <Icon icon='ic:round-star' className='text-maize-dark' width={20} height={20} />
              {listing.rating}
            </span>
          )}
        </div>
        <p className='mt-0.5 truncate text-sm text-gray-600'>
          {[farmerName(listing), listing.location].filter(Boolean).join(", ")}
        </p>

        <p className='mt-4 text-2xl font-bold tabular-nums text-brand-dark'>
          {formatPrice(listing.price)}
          {listing.price > 0 && unit && <span className='text-sm font-normal text-gray-600'> per {unit}</span>}
        </p>
        <p className='mt-0.5 text-sm text-gray-600'>
          {soldOut ? "None left" : `${formatQuantity(listing)} available`}
        </p>

        <div className='mt-auto flex gap-2 pt-5'>
          <button type='button' onClick={() => onView(listing)} className='btn-outline flex-1 px-3 text-sm'>
            Details
          </button>
          {!soldOut && (
            <button type='button' onClick={() => onOffer(listing)} className='btn-primary flex-1 px-3 text-sm'>
              Make an offer
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export const ListingSkeleton = () => (
  <div className='animate-pulse overflow-hidden rounded-3xl border border-gray-200 bg-white' aria-hidden='true'>
    <div className='aspect-[4/3] bg-gray-100' />
    <div className='space-y-3 p-5'>
      <div className='h-5 w-1/2 rounded bg-gray-100' />
      <div className='h-4 w-2/3 rounded bg-gray-100' />
      <div className='h-7 w-1/3 rounded bg-gray-100' />
      <div className='h-12 rounded-xl bg-gray-100' />
    </div>
  </div>
);

export default ListingCard;
