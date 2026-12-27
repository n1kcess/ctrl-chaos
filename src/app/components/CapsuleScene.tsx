"use client";

import { useEffect, useRef } from "react";

interface CapsuleSceneProps {
  onChoose: (choice: "red" | "blue") => void;
}

// A smooth vertical displacement: the shoulders stay still while the outer
// edges rise and fall. Applying it to the whole image avoids cut-out seams.
const displacementMap = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><defs><linearGradient id="g"><stop offset="0" stop-color="rgb(128,255,128)"/><stop offset="38%" stop-color="rgb(128,128,128)"/><stop offset="62%" stop-color="rgb(128,128,128)"/><stop offset="100%" stop-color="rgb(128,0,128)"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/></svg>'
)}`;

export default function CapsuleScene({ onChoose }: CapsuleSceneProps) {
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = (time: number) => {
      displacement.current?.setAttribute("scale", String(Math.sin(time * 2 * Math.PI / 7000) * 100));
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black">
      <style jsx>{`
        .character { filter: url(#capsule-motion); }
        @media (prefers-reduced-motion: reduce) { .character { filter: none; } }
      `}</style>
      <div className="relative w-[min(94vw,900px,85.7vh)]" style={{ aspectRatio: "1224 / 1285" }}>
        <svg viewBox="0 0 1224 1285" className="pointer-events-none absolute inset-0 h-full w-full" role="img" aria-label="A hooded figure offers a red and a blue capsule">
          <defs>
            <filter id="capsule-motion" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
              <feImage href={displacementMap} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
              <feDisplacementMap ref={displacement} in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g className="character">
            <image href="/images/capsule/body.png" width="1224" height="1285" />
            <image href="/images/capsule/left-arm.png" width="1224" height="1285" />
            <image href="/images/capsule/right-arm.png" width="1224" height="1285" />
          </g>
        </svg>
        <button type="button" onClick={() => onChoose("red")} aria-label="Choose red capsule" className="absolute left-[8%] top-[25%] h-[20%] w-[12%] cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400" />
        <button type="button" onClick={() => onChoose("blue")} aria-label="Choose blue capsule" className="absolute right-[8%] top-[25%] h-[20%] w-[12%] cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400" />
      </div>
    </div>
  );
}
