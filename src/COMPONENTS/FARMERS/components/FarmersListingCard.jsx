import { Icon } from "@iconify/react";
import ProducePhoto from "../../GENERAL-UTILITY/ProducePhoto";
import StatusBadge from "../../GENERAL-UTILITY/StatusBadge";
import { formatPrice, formatQuantity, isSoldOut, listingUnit } from "../../../services/listingView";

const FarmersListingCard = ({ listing, onRemove }) => {
  const soldOut = isSoldOut(listing) || !(parseFloat(listing.quantity) > 0);
  const unit = listingUnit(listing);
  const offers = listing.offers || 0;

  const handleRemove = () => {
    if (window.confirm(`Remove your ${listing.prod || "produce"} listing?`)) onRemove();
  };

  return (
    <article className='flex items-center gap-4 p-4 sm:gap-6 sm:p-5'>
      <ProducePhoto src={listing.image} name={listing.prod} className='h-20 w-20 sm:h-24 sm:w-24' />

      <div className='grid min-w-0 flex-1 gap-x-6 gap-y-1 sm:grid-cols-[1.4fr_1fr_1fr] sm:items-center'>
        <div className='min-w-0'>
          <h3 className='truncate text-lg font-semibold'>{listing.prod || "Produce"}</h3>
          <div className='mt-1'><StatusBadge status={soldOut ? "Sold out" : "In stock"} /></div>
        </div>
        <div>
          <p className='text-lg font-bold tabular-nums text-brand-dark'>
            {formatPrice(listing.price)}
            {listing.price > 0 && unit && <span className='text-sm font-normal text-gray-600'> per {unit}</span>}
          </p>
          <p className='text-sm text-gray-600'>{soldOut ? "None left" : `${formatQuantity(listing)} left`}</p>
        </div>
        <p className='text-sm text-gray-600 sm:text-base'>
          {offers === 0 ? "No offers yet" : `${offers} ${offers === 1 ? "offer" : "offers"}`}
        </p>
      </div>

      <button
        type='button'
        onClick={handleRemove}
        aria-label={`Remove ${listing.prod || "listing"}`}
        title='Remove listing'
        className='flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-700 sm:self-center'
      >
        <Icon icon='lucide:trash-2' width={20} height={20} />
      </button>
    </article>
  );
};

export default FarmersListingCard;
