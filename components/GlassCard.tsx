"use client";
import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { twMerge } from "tailwind-merge";
import DistortionFilter from "./DistortionFilter";

type GlassCardProps = {
  children: React.ReactNode;
  variant?: "simple" | "distorted";
  className?: string;
} & HTMLMotionProps<"div">;

const GlassCard = ({
  children,
  variant = "simple",
  className = "",
  ...rest
}: GlassCardProps) => {
  const responsiveStyles = `
    relative 
    glass-border 
    bg-black/20 
    
    rounded-[16px] 
    lg:rounded-[24px]

    drop-shadow-[0_4px_24px_rgba(0,0,0,0.25)] 
    lg:drop-shadow-[0_8px_32px_rgba(0,0,0,0.35)]
  `;

  const cardClassName = twMerge(responsiveStyles, className);

  const cardStyle = {
    backdropFilter: `brightness(1.1) blur(10px) ${
      variant === "distorted" ? "url(#displacementFilter)" : ""
    }`,
    WebkitBackdropFilter: `brightness(1.1) blur(10px) ${
      variant === "distorted" ? "url(#displacementFilter)" : ""
    }`,
  };

  return (
    <>
      {variant === "distorted" && <DistortionFilter />}

      <motion.div className={cardClassName} style={cardStyle} {...rest}>
        <div className="relative z-10 text-white">{children}</div>
      </motion.div>
    </>
  );
};

export default GlassCard;
