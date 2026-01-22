import React, { useState } from "react";
import dataGlasses from "./data/dataGlasses.json";

const Glasses = () => {
  const [glass, setGlass] = useState(null);
  return (
    <div>
      <div className="font-display bg-background-light dark:bg-background-dark h-screen lg:overflow-hidden overflow-y-auto relative overflow-x-hidden text-gray-800 dark:text-gray-100 transition-colors duration-300">
        {/* Background */}
        <div className="fixed inset-0 z-0">
          <img
            alt="Workspace background with laptop and tools"
            className="w-full h-full object-cover"
            src="/glassesImage/background.jpg"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-20 bg-gradient-to-br from-gray-900/60 via-black/55 to-gray-900/60 backdrop-blur-lg border-b border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          <div className="relative">
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto px-6 py-3.5 md:py-6 relative">
              <h1 className="text-center text-white font-semibold text-sm md:text-base tracking-[0.35em] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)]">
                Try Glasses App Online
              </h1>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="relative z-10 pt-16 md:pt-20 pb-6 lg:pb-4 min-h-screen lg:h-screen flex flex-col items-center lg:justify-center">
          {/* Models Section */}
          <div className="container mx-auto px-4 py-6 lg:py-4">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 lg:gap-8 justify-between items-center max-w-3xl mx-auto">
              {/* Model with Glasses - Left */}
              <div className="relative w-56 h-72 lg:w-64 lg:h-80 shadow-2xl overflow-hidden opacity-95">
                <img
                  className="w-full h-full object-cover"
                  src="/glassesImage/model.jpg"
                  alt="Model wearing glasses"
                />
                <img
                  className="absolute top-16 lg:top-20 left-1/2 -translate-x-1/2 w-32 opacity-70"
                  src={glass ? glass.url : ""}
                  alt={glass ? glass.name : ""}
                />
                {/* Info Box */}
                {glass && (
                  <div className="absolute bottom-0 left-0 right-0 bg-orange-400 px-4 py-3 opacity-40">
                    <h3 className="text-blue-700 font-bold text-base uppercase mb-1">
                      {glass ? glass.name : ""}
                    </h3>
                    <p className="text-white text-xs leading-snug">
                      {glass ? glass.desc : ""}
                    </p>
                  </div>
                )}
              </div>

              {/* Model without Glasses - Right */}
              <div className="relative w-56 h-72 lg:w-64 lg:h-80 shadow-2xl overflow-hidden opacity-95">
                <img
                  className="w-full h-full object-cover"
                  src="/glassesImage/model.jpg"
                  alt="Model without glasses"
                />
              </div>
            </div>
          </div>

          {/* Glasses Grid Section */}
          <div className=" bg-white/95 backdrop-blur-sm py-6 lg:py-8 lg:px-24 px-4 lg:mt-2 ">
            <div className="container mx-auto max-w-3xl">
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3 lg:gap-3">
                {dataGlasses.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setGlass(item)}
                    className={`border-2 p-2 bg-white hover:shadow-md transition-all duration-200 ${
                      glass?.id === item.id
                        ? "border-orange-400 shadow-md"
                        : "border-gray-200 hover:border-orange-400"
                    }`}
                  >
                    <img
                      className="w-full h-auto object-contain"
                      src={item.url}
                      alt={item.name}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Glasses;
