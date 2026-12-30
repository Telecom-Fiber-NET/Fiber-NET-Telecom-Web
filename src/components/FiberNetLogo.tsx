import React from "react";

interface FiberNetLogoProps {
  className?: string;
}

const FiberNetLogo: React.FC<FiberNetLogoProps> = ({ className = "" }) => {
  // Logotipo oficial da Fiber.NET fornecido pelo usuário.
  const imageUrl =
    "https://res.cloudinary.com/dbblxiya7/image/upload/v1763728271/Design_sem_nome_pcysok.svg";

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
