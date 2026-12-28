import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Produce from "../../GENERAL-UTILITY/Produce";
import ListingResults from "./ListingResults";

/** Search box and sort menu. `browser` comes from useListingBrowser. */
export const ListingFilters = ({ browser }) => (
  <div className='flex flex-col gap-3 sm:flex-row'>
    <label className='relative flex-1'>
      <span className='sr-only'>Search by produce, farmer or place</span>
      <Icon icon='lucide:search' className='absolute left-5 top-1/2 z-10 -translate-y-1/2' width={20} height={20} />
      <input
        type='search'
        value={browser.search}
        onChange={(event) => browser.setSearch(event.target.value)}
        placeholder='Search produce, farmer or place'
        className='field rounded-full pl-13'
      />
    </label>
    <label className='sm:w-56'>
      <span className='sr-only'>Sort listings</span>
      <select value={browser.sort} onChange={(event) => browser.setSort(event.target.value)} className='field rounded-full px-5 font-medium'>
        <option value='newest'>Newest first</option>
        <option value='priceLow'>Price: low to high</option>
        <option value='priceHigh'>Price: high to low</option>
        <option value='rating'>Top rated</option>
      </select>
    </label>
  </div>
);

/** Produce chips, the listing count, and the listings themselves. */
export const ListingBrowserResults = ({ browser }) => {
  const { listings, products, results, product, setProduct, loading, error, wakingUp, reload, clear } = browser;

  return (
    <>
      {products.length > 0 && (
        <div className='no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0' role='group' aria-label='Filter by produce'>
          {["", ...products].map((name) => (
            <button
              key={name || "all"}
              type='button'
              aria-pressed={product === name}
              onClick={() => setProduct(name)}
              className={`relative isolate flex min-h-12 shrink-0 items-center gap-2 rounded-full pr-5 font-semibold transition-colors duration-300 ${name ? "pl-2.5" : "pl-5"} ${product === name ? "text-white" : "bg-white hover:bg-zest"}`}
            >
              {product === name && <motion.span layoutId='produce-chip' transition={{ type: "spring", stiffness: 400, damping: 32 }} className='absolute inset-0 -z-10 rounded-full bg-deep' />}
              {name && <Produce name={name} className='h-8 w-8' />}
              {name || "All produce"}
            </button>
          ))}
        </div>
      )}

      {!loading && listings.length > 0 && (
        <p className='mb-4 mt-6 font-medium text-gray-600' aria-live='polite'>
          {results.length} {results.length === 1 ? "listing" : "listings"}
        </p>
      )}

      <ListingResults
        items={results}
        loading={loading}
        error={error}
        wakingUp={wakingUp}
        onRetry={reload}
        empty={
          <div className='rounded-3xl bg-sky px-6 py-14 text-center'>
            <p className='font-display text-xl font-bold tracking-tight'>
              {listings.length ? "Nothing matches your search" : "No produce is listed yet"}
            </p>
            {listings.length > 0 && (
              <button type='button' onClick={clear} className='btn-outline mt-5'>Show all produce</button>
            )}
          </div>
        }
      />
    </>
  );
};
