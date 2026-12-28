import { Icon } from "@iconify/react";

/** One dashboard figure. `highlight` puts it on the deep green ground. */
const StatCard = ({ label, value, icon, highlight = false }) => (
  <div className={`flex h-full flex-col justify-between gap-4 rounded-3xl p-4 sm:p-6 ${highlight ? "bg-deep text-white" : "border border-gray-200 bg-white"}`}>
    <Icon icon={icon} width={26} height={26} className={highlight ? "text-maize" : "text-brand"} />
    <div>
      <p className='truncate text-[26px] font-bold leading-tight tabular-nums sm:text-3xl'>{value}</p>
      <p className={`mt-1 text-sm ${highlight ? "text-white/80" : "text-gray-600"}`}>{label}</p>
    </div>
  </div>
);

export default StatCard;
