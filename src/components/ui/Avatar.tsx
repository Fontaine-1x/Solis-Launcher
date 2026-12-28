import { useState } from "react";

const FALLBACK = "/icon.png";

const Avatar = ({ src, className = "" }: { src?: string | null; className?: string }) => {
  const [failed, setFailed] = useState<string>();

  return (
    <img
      src={src && src !== failed ? src : FALLBACK}
      alt=""
      className={`shrink-0 bg-panel/40 object-cover ${className}`}
      onError={() => src && setFailed(src)}
    />
  );
};

export default Avatar;
