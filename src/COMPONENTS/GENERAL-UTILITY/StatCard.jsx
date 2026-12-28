import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import CountUp from "../MOTION/CountUp";

const tones = {
  zest: "bg-zest text-ink",
  pink: "bg-pink text-ink",
  sky: "bg-sky text-ink",
  sun: "bg-sun text-ink",
  deep: "bg-deep text-white",
};

/** One dashboard figure on a colour of its own. `order` staggers the entrance. */
const StatCard = ({ label, value, prefix, icon, tone = "zest", order = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40, scale: 0.92 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ type: "spring", stiffness: 210, damping: 19, delay: order * 0.07 }}
    whileHover={{ y: -6, rotate: order % 2 ? 1 : -1 }}
    className={`flex h-full min-h-36 flex-col justify-between gap-4 rounded-3xl p-4 sm:min-h-44 sm:p-6 ${tones[tone]}`}
  >
    <Icon icon={icon} width={32} height={32} className={tone === "deep" ? "text-zest" : ""} />
    <div>
      <p className='truncate font-display text-[21px] font-extrabold leading-tight tracking-tight tabular-nums sm:text-[28px]'>
        <CountUp value={value} prefix={prefix} />
      </p>
      <p className='mt-1 font-medium'>{label}</p>
    </div>
  </motion.div>
);

export default StatCard;
