import { Icon } from "@iconify/react";
import ListingResults from "./ListingResults";

/** Search box and sort menu. `browser` comes from useListingBrowser. */
export const ListingFilters = ({ browser }) => (
  <div className='flex flex-col gap-3 sm:flex-row'>
    <label className='relative flex-1'>
      <span className='sr-only'>Search by produce, farmer or place</span>
      <Icon icon='ri:search-line' className='absolute left-4 top-1/2 -translate-y-1/2 text-brand' width={20} height={20} />
      <input
        type='search'
        value={browser.search}
        onChange={(event) => browser.setSearch(event.target.value)}
        placeholder='Search produce, farmer or place'
        className='field pl-12'
      />
    </label>
    <label className='sm:w-56'>
      <span className='sr-only'>Sort listings</span>
      <select value={browser.sort} onChange={(event) => browser.setSort(event.target.value)} className='field'>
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
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${
                product === name
                  ? "border-brand bg-brand text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:border-brand hover:text-brand-dark"
              }`}
            >
              {name || "All produce"}
            </button>
          ))}
        </div>
      )}

      {!loading && listings.length > 0 && (
        <p className='mb-4 mt-5 text-gray-600' aria-live='polite'>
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
          <div className='rounded-3xl border border-gray-200 bg-white px-6 py-14 text-center'>
            <p className='text-lg font-semibold'>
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
