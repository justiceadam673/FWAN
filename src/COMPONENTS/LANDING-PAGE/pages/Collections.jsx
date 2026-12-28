import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import ListingResults from "../utility/ListingResults";
import { useListings } from "../../../services/useListings";
import { filterListings } from "../../../services/listingView";

const Collections = () => {
  const { listings, loading, error, wakingUp, reload } = useListings();
  const [search, setSearch] = useState("");
  const [product, setProduct] = useState("");
  const [sort, setSort] = useState("newest");

  const products = useMemo(() => {
    const names = new Map(listings.filter((item) => item.prod).map((item) => [item.prod.toLowerCase(), item.prod]));
    return [...names.values()].sort((a, b) => a.localeCompare(b));
  }, [listings]);
  const results = useMemo(
    () => filterListings(listings, { search, product, sort }),
    [listings, search, product, sort],
  );

  const clearFilters = () => {
    setSearch("");
    setProduct("");
  };

  return (
    <div className='mx-auto max-w-[1280px] px-5 pb-20 pt-8 md:px-10 lg:pt-4'>
      <h1 className='kodchasan-semibold text-[30px] leading-tight text-[#1E1E1E] md:text-[42px]'>Fresh from the farm</h1>
      <p className='mt-2 max-w-xl text-base text-gray-600'>
        Browse what farmers are selling now, then send them your offer.
      </p>

      <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
        <label className='relative flex-1'>
          <span className='sr-only'>Search by produce, farmer or place</span>
          <Icon icon='ri:search-line' className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' width={20} height={20} />
          <input
            type='search'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder='Search produce, farmer or place'
            className='h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-base outline-none focus:border-[#3D8236] focus:ring-2 focus:ring-[#3D8236]/20'
          />
        </label>
        <label className='sm:w-56'>
          <span className='sr-only'>Sort listings</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className='h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-base outline-none focus:border-[#3D8236] focus:ring-2 focus:ring-[#3D8236]/20'
          >
            <option value='newest'>Newest first</option>
            <option value='priceLow'>Price: low to high</option>
            <option value='priceHigh'>Price: high to low</option>
            <option value='rating'>Top rated</option>
          </select>
        </label>
      </div>

      {products.length > 0 && (
        <div className='-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0' role='group' aria-label='Filter by produce'>
          {["", ...products].map((name) => (
            <button
              key={name || "all"}
              type='button'
              aria-pressed={product === name}
              onClick={() => setProduct(name)}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-sm transition-colors ${
                product === name
                  ? "border-[#3D8236] bg-[#3D8236] text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:border-[#3D8236] hover:text-[#3D8236]"
              }`}
            >
              {name || "All produce"}
            </button>
          ))}
        </div>
      )}

      {!loading && listings.length > 0 && (
        <p className='mb-5 mt-6 text-sm text-gray-600' aria-live='polite'>
          {results.length} {results.length === 1 ? "listing" : "listings"}
        </p>
      )}
      {(loading || error) && <div className='mt-8' />}

      <ListingResults
        items={results}
        loading={loading}
        error={error}
        wakingUp={wakingUp}
        onRetry={reload}
        empty={
          <div className='rounded-[20px] border border-gray-200 bg-white px-6 py-14 text-center'>
            <p className='poppins-semibold text-lg text-[#1E1E1E]'>
              {listings.length ? "Nothing matches your search" : "No produce is listed yet"}
            </p>
            {listings.length > 0 && (
              <button type='button' onClick={clearFilters} className='mt-3 min-h-11 px-4 text-sm font-medium text-[#3D8236] underline'>
                Show all produce
              </button>
            )}
          </div>
        }
      />
    </div>
  );
};

export default Collections;
