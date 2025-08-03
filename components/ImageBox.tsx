import Image from "next/image";
import React from "react";

type ImageBoxProps = {
  src: string;
  alt: string;
  isSelected?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

export default function ImageBox({
  src,
  alt,
  isSelected = false,
  ...rest
}: ImageBoxProps) {
  return (
    <div
      {...rest}
      className={`
        cursor-pointer
        relative h-28 w-28 overflow-hidden rounded-2xl 
        transition-all duration-300 ease-in-out
        ${
          isSelected
            ? "border-2 border-brandAccent/60 ring-2 ring-brandAccent/50 shadow-xl shadow-brandAccent/20"
            : "border border-white/15"
        }
        ${rest.className ?? ""}
      `}
      style={{
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        backgroundColor: "rgba(0, 0, 0, 0.15)",
        ...rest.style,
      }}
    >
      <Image src={src} fill alt={alt} className="object-contain p-3" />
    </div>
  );
}
