import { useState } from "react";
import Produce from "./Produce";
import { produceGround, produceKind } from "../../services/produceKind";

/** A listing's photo, or a drawing of the crop when there is none. Size it with `className`. */
const ProducePhoto = ({ src, name, large = false, className = "h-16 w-16" }) => {
  const [failed, setFailed] = useState(false);
  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden ${large ? "rounded-3xl p-8" : "rounded-2xl p-[0.4rem]"} ${className}`}
      style={{ background: produceGround[produceKind(name)] }}
    >
      {src && !failed ? (
        <img src={src} alt='' loading='lazy' onError={() => setFailed(true)} className={`object-cover ${large ? "-m-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] max-w-none" : "-m-[0.4rem] h-[calc(100%+0.8rem)] w-[calc(100%+0.8rem)] max-w-none"}`} />
      ) : (
        <Produce name={name} className={`h-full w-full ${large ? "animate-float" : ""}`} />
      )}
    </span>
  );
};

export default ProducePhoto;
