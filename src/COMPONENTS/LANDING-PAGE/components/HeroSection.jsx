import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import harvest from "../../../assets/img/harvest.webp";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const search = (event) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/collections?q=${encodeURIComponent(term)}` : "/collections");
  };

  return (
    <section className='relative mt-16 overflow-hidden bg-deep text-white lg:mt-20'>
      <img
        src={harvest}
        alt='Freshly picked onions, tomatoes and peppers'
        fetchPriority='high'
        className='h-60 w-full object-cover sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%] lg:object-[70%_50%]'
      />
      <div className='absolute inset-x-0 top-0 h-60 bg-linear-to-t from-deep to-transparent to-45% sm:h-80 lg:inset-y-0 lg:left-[38%] lg:right-0 lg:h-full lg:bg-linear-to-r lg:to-50%' />

      <div className='shell relative pb-12 pt-4 lg:flex lg:min-h-[620px] lg:items-center lg:py-20'>
        <div className='lg:max-w-[600px]'>
          <h1 className='text-[38px] font-bold leading-[1.1] sm:text-[52px] lg:text-[64px]'>
            The marketplace for farmers and buyers
          </h1>
          <p className='mt-5 max-w-[52ch] text-[17px] leading-relaxed text-white/85 lg:text-lg'>
            Buy fresh produce straight from the people who grow it, or list your
            harvest and let buyers come to you.
          </p>

          <form onSubmit={search} role='search' className='mt-8 flex gap-2 rounded-2xl bg-white p-2'>
            <label className='flex min-w-0 flex-1 items-center gap-3 pl-3 text-ink'>
              <Icon icon='ri:search-line' width={22} height={22} className='shrink-0 text-brand' />
              <span className='sr-only'>Search produce, farmer or place</span>
              <input
                type='search'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder='Try tomatoes, or Jos'
                className='h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-gray-400'
              />
            </label>
            <button type='submit' className='btn-maize px-5 sm:px-7'>Search</button>
          </form>

          <div className='mt-6 flex flex-wrap gap-x-7 gap-y-1 font-medium'>
            <Link to='/farmersignup' className='inline-flex min-h-11 items-center gap-2 underline decoration-maize decoration-2 underline-offset-8 hover:text-maize'>
              Sell your harvest
            </Link>
            <Link to='/buyersignup' className='inline-flex min-h-11 items-center gap-2 underline decoration-maize decoration-2 underline-offset-8 hover:text-maize'>
              Join as a buyer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
