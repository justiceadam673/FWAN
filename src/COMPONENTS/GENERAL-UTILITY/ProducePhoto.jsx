import { useState } from "react";
import { Icon } from "@iconify/react";

/** Small produce picture that falls back to a plant symbol. Size it with `className`. */
const ProducePhoto = ({ src, className = "h-16 w-16" }) => {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-brand-soft text-brand ${className}`}>
      {src && !failed ? (
        <img src={src} alt='' loading='lazy' onError={() => setFailed(true)} className='h-full w-full object-cover' />
      ) : (
        <Icon icon='ri:plant-line' width={28} height={28} />
      )}
    </span>
  );
};

export default ProducePhoto;
