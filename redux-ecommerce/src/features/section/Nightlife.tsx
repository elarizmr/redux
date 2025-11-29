import React from "react";
import topRightVideo from "../../assets/Jaegermeister-Product-Orange-Desktop.mp4";
import bottomLeftVideo from "../../assets/Jaegermeister-Product-Orange-Desktop.mp4";

const NightlifeSection: React.FC = () => {
  return (
    <section className="w-full bg-[#064633] py-20 px-6 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-3 auto-rows-[220px] md:auto-rows-[260px]">

          
          <div className="relative overflow-hidden rounded-[30px]">
            <img
              src="https://images.ctfassets.net/lzmdclvz8tzc/6S8ULJnEshwbW2nu42z7lD/b86e7ef1cefe775e20b415b18f4981c4/Ja__germeister-Fassreife-Fass-Desktop_V2.jpeg?fm=webp&w=1080&q=75"
              alt="Barrels"
              className="h-full w-full object-cover"
            />
          </div>

        
          <div className="relative overflow-hidden rounded-[30px]">
            <img
              src="https://images.ctfassets.net/lzmdclvz8tzc/96HisRRqNutDR2t9nAubD/24b7a58b2578e1039e0c15da7a6b3cf5/JM_INT_CORE_After_work_APAC_1.jpg?fm=webp&w=1920&q=75"
              alt="Crew"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative overflow-hidden rounded-[30px]">
            <video
              src={topRightVideo}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />

            <button className="absolute bottom-3 right-3 bg-black/40 text-white rounded-full p-2 backdrop-blur-md">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            </button>
          </div>

         
          <div className="relative overflow-hidden rounded-[30px]">
            <video
              src={bottomLeftVideo}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />

            <button className="absolute bottom-3 right-3 bg-black/40 text-white rounded-full p-2 backdrop-blur-md">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            </button>
          </div>

         
          <div className="relative overflow-hidden rounded-[30px] bg-[#d45f2e] col-span-1 md:col-span-2 flex items-center justify-center p-6 md:p-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-30 bg-[length:6px_6px]"
               style={{
        backgroundImage:
          "url('https://www.jagermeister.com/img/font.svg')",
      }}
    ></div>

            <div className="relative z-10 max-w-3xl text-center text-white">
              <h2 className="text-2xl md:text-4xl font-extrabold leading-snug">
                TAKE A LOOK AROUND AND DISCOVER
                <br />
                THE VIBRANT WORLD OF NIGHTLIFE!
              </h2>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NightlifeSection;
