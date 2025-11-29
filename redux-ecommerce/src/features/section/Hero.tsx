import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative h-[90vh] w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.ctfassets.net/lzmdclvz8tzc/6S8ULJnEshwbW2nu42z7lD/b86e7ef1cefe775e20b415b18f4981c4/Ja__germeister-Fassreife-Fass-Desktop_V2.jpeg?fm=webp&w=1080&q=75')",
      }}
    >
   
      <div className="absolute inset-0 bg-black/40"></div>

     
      <div className="relative z-10 flex h-full items-end px-10 md:px-20 pb-20">
        <div className="max-w-xl text-white">
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            BE READY FOR <br />
            <span className="text-5xl md:text-7xl">#BESTDRINKS</span>
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Discover the legendary taste of JÄGERMEISTER.
            <br />
            Make this night a memory.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
