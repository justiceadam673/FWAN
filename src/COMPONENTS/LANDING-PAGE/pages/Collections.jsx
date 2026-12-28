import { useSearchParams } from "react-router-dom";
import { ListingFilters, ListingBrowserResults } from "../utility/ListingBrowser";
import { useListingBrowser } from "../../../services/useListings";

const Collections = () => {
  const [params] = useSearchParams();
  const browser = useListingBrowser(params.get("q") || "");

  return (
    <>
      <div className='bg-deep text-white'>
        <div className='shell pb-8 pt-10 lg:pb-10 lg:pt-14'>
          <h1 className='text-[34px] font-bold leading-tight lg:text-[52px]'>Fresh from the farm</h1>
          <p className='mt-2 text-[17px] text-white/85'>
            Browse what farmers are selling now, then send them your offer.
          </p>
          <div className='mt-7'>
            <ListingFilters browser={browser} />
          </div>
        </div>
      </div>
      <div className='bg-canvas'>
        <div className='shell pb-20 pt-6'>
          <ListingBrowserResults browser={browser} />
        </div>
      </div>
    </>
  );
};

export default Collections;
