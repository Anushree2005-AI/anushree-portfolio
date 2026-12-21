import { useState } from "react";
import { profile } from "./data/profile";

interface PortraitPlateProps {
  dimmed: boolean;
}

export default function PortraitPlate({ dimmed }: PortraitPlateProps) {
  const [source, setSource] = useState(profile.portraitSrc);

  return (
    <div className={`portrait-holder ${dimmed ? "is-dimmed" : ""}`}>
      <img
        src={source}
        alt={profile.portraitAlt}
        width="1100"
        height="1100"
        draggable={false}
        decoding="async"
        onError={() => {
          if (source !== "/portrait-placeholder.svg") {
            setSource("/portrait-placeholder.svg");
          }
        }}
      />
    </div>
  );
}
