import { useMemo } from "react";
import { Link } from "react-router-dom";
import ListingResults from "../utility/ListingResults";
import { useListings } from "../../../services/useListings";
import { featuredListings } from "../../../services/listingView";

const ProductGrid = () => {
  const { listings, loading, error, wakingUp, reload } = useListings();
  const featured = useMemo(() => featuredListings(listings, 6), [listings]);

  return (
    <section className='bg-[#f8faf8] px-5 py-16 md:px-12 lg:py-24'>
      <div className='mx-auto max-w-[1280px]'>
        <div className='mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-12'>
          <div>
            <h2 className='kodchasan-semibold text-[28px] leading-tight text-[#1E1E1E] md:text-[40px]'>On the market now</h2>
            <p className='mt-2 text-base text-gray-600'>Produce listed by farmers on Fwan.</p>
          </div>
          <Link to='/collections' className='inline-flex min-h-11 items-center font-medium text-[#3D8236] underline-offset-4 hover:underline'>
            See all produce
          </Link>
        </div>
        <ListingResults
          items={featured}
          loading={loading}
          error={error}
          wakingUp={wakingUp}
          onRetry={reload}
          skeletons={3}
          empty={<p className='py-10 text-center text-gray-600'>No produce is listed right now. Please check back soon.</p>}
        />
      </div>
    </section>
  );
};

export default ProductGrid;
