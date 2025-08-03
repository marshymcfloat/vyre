"use client";

import React from "react";

const DistortionFilter = () => {
  return (
    <svg style={{ display: "none" }}>
      <filter id="displacementFilter">
        <feTurbulence
          type="turbulence"
          baseFrequency="0.02 0.08"
          numOctaves="2"
          result="turbulence"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="turbulence"
          scale={30}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
};

export default DistortionFilter;
