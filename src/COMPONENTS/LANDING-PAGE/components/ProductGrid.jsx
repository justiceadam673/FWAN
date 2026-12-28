import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import ListingResults from "../utility/ListingResults";
import PriceTicker from "./PriceTicker";
import { Reveal, RevealText } from "../../MOTION/Reveal";
import { useListings } from "../../../services/useListings";
import { featuredListings } from "../../../services/listingView";

const ProductGrid = () => {
  const { listings, loading, error, wakingUp, reload } = useListings();
  const featured = useMemo(() => featuredListings(listings, 12), [listings]);

  return (
    <>
      <PriceTicker listings={featured} />
      <section className='bg-white py-16 lg:py-28'>
        <div className='shell'>
          <div className='mb-8 flex flex-wrap items-end justify-between gap-5 lg:mb-12'>
            <RevealText text='On the market now' className='text-[34px] font-extrabold leading-[1.05] lg:text-[60px]' />
            <Reveal delay={0.2}>
              <Link to='/collections' className='btn-outline group'>
                See all produce
                <Icon icon='tabler:arrow-right' width={20} height={20} className='transition-transform duration-300 group-hover:translate-x-1' />
              </Link>
            </Reveal>
          </div>
          <ListingResults
            items={featured.slice(0, 6)}
            loading={loading}
            error={error}
            wakingUp={wakingUp}
            onRetry={reload}
            skeletons={3}
            empty={<p className='py-10 text-center text-gray-600'>No produce is listed right now. Please check back soon.</p>}
          />
        </div>
      </section>
    </>
  );
};

export default ProductGrid;
