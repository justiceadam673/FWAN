import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import ListingResults from "../utility/ListingResults";
import { useListings } from "../../../services/useListings";
import { featuredListings } from "../../../services/listingView";

const ProductGrid = () => {
  const { listings, loading, error, wakingUp, reload } = useListings();
  const featured = useMemo(() => featuredListings(listings, 6), [listings]);

  return (
    <section className='bg-canvas py-14 lg:py-20'>
      <div className='shell'>
        <div className='mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2'>
          <h2 className='text-[30px] font-bold leading-tight lg:text-[40px]'>On the market now</h2>
          <Link to='/collections' className='inline-flex min-h-11 items-center gap-2 font-medium text-brand-dark hover:underline'>
            See all produce
            <Icon icon='tabler:arrow-right' width={20} height={20} />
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
