import React from "react";
import logo from "../../img/LogotipoPrincipal.png";

interface FiberNetLogoProps {
  className?: string;
}

const FiberNetLogo: React.FC<FiberNetLogoProps> = ({ className = "" }) => {
  return (
    <img
      src={logo}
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
