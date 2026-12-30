import React from "react";

interface FiberNetLogoProps {
  className?: string;
}

const FiberNetLogo: React.FC<FiberNetLogoProps> = ({ className = "" }) => {
  // Usa o arquivo SVG oficial já publicado no domínio da Fiber.NET.
  const imageUrl =
    "https://res.cloudinary.com/dbblxiya7/image/upload/v1763728839/3_wmk7t6.svg";

  return (
    <img
      src={imageUrl}
      alt="Fiber.NET Telecom"
      className={`block h-8 w-auto max-w-full shrink-0 object-contain ${className}`}
      loading="eager"
      decoding="async"
      width="450"
      height="120"
    />
  );
};

export default FiberNetLogo;
