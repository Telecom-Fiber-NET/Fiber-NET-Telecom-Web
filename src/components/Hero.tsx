import React from "react";
import FiberNetTextLogo from "./FiberNetTextLogo";
import heroMascot from "../../img/heromascot.png";

const Hero: React.FC = () => {
  return (
    <div className="relative bg-fiber-dark pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-fiber-orange rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              <FiberNetTextLogo className="text-4xl sm:text-6xl lg:text-7xl drop-shadow-md" />
              <span className="text-2xl sm:text-4xl lg:text-5xl ml-3">
                Internet Fibra Óptica em{" "}
                <span className="text-fiber-orange">Rio das Flores</span>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl font-light">
              Conexão Banda Larga de ultravelocidade com o melhor suporte da região. Empresa 100% local e homologada pela ANATEL.
            </p>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center lg:text-left w-full border-t border-white/10 pt-10">
              <div>
                <div className="text-3xl font-bold text-fiber-orange mb-1">100%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Regional</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-fiber-orange mb-1">2017</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Fundação</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-fiber-orange mb-1">ANATEL</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Homologado</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-fiber-orange mb-1">Suporte</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Local</div>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 flex justify-center items-center">
            <div className="relative w-full max-w-[500px] aspect-square">
              <div className="absolute inset-0 bg-fiber-orange/20 rounded-full blur-[100px] animate-pulse"></div>
              <img
                src={heroMascot}
                alt="Mascote Fiber.NET - Robô futurista"
                className="w-full h-full object-contain relative z-10 animate-float drop-shadow-2xl"
                loading="eager"
                decoding="async"
                width="648"
                height="648"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
