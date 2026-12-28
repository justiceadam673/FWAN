import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Produce from "../../GENERAL-UTILITY/Produce";
import { RevealText } from "../../MOTION/Reveal";
import { ListingFilters, ListingBrowserResults } from "../utility/ListingBrowser";
import { useListingBrowser } from "../../../services/useListings";

const heap = [
  ["pumpkin", "right-[17%] w-[13%]", 0.15],
  ["pepper", "right-[29%] w-[10%]", 0.25],
  ["tomato", "right-[2%] w-[15%]", 0.35],
  ["onion", "right-[38%] w-[8%]", 0.45],
];

const Collections = () => {
  const [params] = useSearchParams();
  const browser = useListingBrowser(params.get("q") || "");

  return (
    <>
      <div className='relative overflow-hidden bg-sky'>
        <div aria-hidden='true' className='absolute inset-0 hidden lg:block'>
          {heap.map(([kind, place, delay]) => (
            <motion.div
              key={kind}
              initial={{ y: "-120%", rotate: -80 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 11, delay }}
              className={`absolute bottom-[34%] ${place}`}
            >
              <Produce kind={kind} className='w-full' />
            </motion.div>
          ))}
        </div>
        <div className='shell relative pb-8 pt-28 lg:pb-10 lg:pt-44'>
          <RevealText as='h1' text='Fresh from the farm' className='max-w-[11ch] text-[clamp(2.2rem,10vw,3.2rem)] font-extrabold leading-[1.04] lg:text-[76px]' />
          <p className='mt-4 max-w-[40ch] text-lg leading-snug lg:text-xl'>
            Browse what farmers are selling now, then send them your offer.
          </p>
          <div className='mt-7 lg:mt-12'>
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
