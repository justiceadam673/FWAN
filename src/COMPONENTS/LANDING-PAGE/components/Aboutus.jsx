import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import AboutUsImage from "../../../assets/img/about.webp";

const AboutUs = () => (
  <section className='bg-white'>
    <div className='grid lg:grid-cols-2'>
      <div className='relative h-72 overflow-hidden sm:h-96 lg:h-auto lg:min-h-[600px]'>
        <img
          src={AboutUsImage}
          alt='Wooden crates stacked with apples and grapes in a cold store'
          loading='lazy'
          className='absolute inset-0 h-full w-full scale-105 object-cover'
        />
      </div>
      <div className='flex items-center px-5 py-14 md:px-10 lg:px-16 lg:py-24'>
        <div className='max-w-[560px]'>
          <h2 className='text-[30px] font-bold leading-tight lg:text-[40px]'>Why we started Fwan</h2>
          <p className='mt-5 text-lg leading-relaxed text-gray-800'>
            For too long, small-scale farmers have struggled to get fair prices
            and reach the right buyers. At the same time, buyers struggle to find
            fresh, affordable produce they can trace back to its source.
          </p>
          <p className='mt-4 leading-relaxed text-gray-600'>
            Fwan brings the two together, so farmers earn more from what they grow
            and buyers know where their food comes from.
          </p>
          <Link to='/aboutus' className='btn-outline group mt-8'>
            Read our story
            <Icon icon='tabler:arrow-right' width={20} height={20} className='transition-transform group-hover:translate-x-1' />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default AboutUs;
