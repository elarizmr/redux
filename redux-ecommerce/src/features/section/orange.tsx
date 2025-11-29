import React from "react";
import orangeVideo from "../../assets/Jaegermeister-Product-Orange-Desktop.mp4";

const OrangeSection: React.FC = () => {
  return (
    <section className="w-full bg-[#064633] py-20 px-6 md:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-[40px] bg-[#d45f2e] flex flex-col md:flex-row">
          
          
          <div
            className="pointer-events-none absolute inset-0 opacity-20 bg-[length:6px_6px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 6px)",
            }}
          />

         
          <div className="relative md:w-[55%] p-4 md:p-8 flex items-center justify-center">
            <div className="relative rounded-[35px] overflow-hidden w-full h-[280px] md:h-[380px] shadow-xl">

              <video
                src={orangeVideo}
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />

              
              <button className="absolute bottom-4 right-4 bg-white/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              </button>

            </div>
          </div>

        
          <div className="relative md:w-[45%] p-8 md:p-14 z-10 flex flex-col justify-center text-white">

            <p className="text-xs md:text-sm tracking-wide font-semibold opacity-80">
              ALREADY TRIED?
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 leading-tight">
              NEW: JÄGERMEISTER <br /> ORANGE
            </h2>

            <p className="mt-4 text-base md:text-lg opacity-90">
              THE TASTE OF THE ORIGINAL WITH A TOUCH OF ORANGE ZEST
            </p>

            <button className="mt-6 bg-white text-[#d45f2e] font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition">
              GET JUICY
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default OrangeSection;
