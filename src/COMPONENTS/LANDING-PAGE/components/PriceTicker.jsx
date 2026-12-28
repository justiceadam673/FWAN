import { Link } from "react-router-dom";
import Produce from "../../GENERAL-UTILITY/Produce";
import { formatPrice, listingUnit } from "../../../services/listingView";

/** Asking prices from current listings, sliding past. Pauses under the mouse. */
const PriceTicker = ({ listings }) => {
  if (listings.length < 3) return null;
  const run = [...listings, ...listings];

  return (
    <div className='group overflow-hidden bg-deep py-4 text-white'>
      <ul className='flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]'>
        {run.map((listing, index) => (
          <li key={`${listing.id}-${index}`} aria-hidden={index >= listings.length}>
            <Link
              to={`/collections?q=${encodeURIComponent(listing.prod)}`}
              tabIndex={index >= listings.length ? -1 : undefined}
              className='flex items-center gap-3 px-6 text-lg font-medium transition-colors hover:text-zest'
            >
              <Produce name={listing.prod} className='h-9 w-9' />
              {listing.prod}
              <span className='font-bold text-zest'>{formatPrice(listing.price)}</span>
              <span className='-ml-1 text-base text-white/70'>per {listingUnit(listing)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PriceTicker;
