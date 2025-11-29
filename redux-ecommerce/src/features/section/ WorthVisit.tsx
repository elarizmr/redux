import React from "react";

const cards = [
  {
    title: "OUR PRODUCTS",
    img: "https://images.ctfassets.net/lzmdclvz8tzc/faUvtJ0CBGewmyN7q2ePB/aa5bd5e3ff48aa262d6e0dbfbc916d76/ourproductsteaser.jpg?fm=webp&w=2048&q=75",
  },
  {
    title: "OUR STORY",
    img: "https://images.ctfassets.net/lzmdclvz8tzc/5GkuVEnfKmWEJVBEkoy6YQ/465ab00628dc231cff4447cc31513713/homepage_teaser_our_story.jpg?fm=webp&w=2048&q=75",
  },
  {
    title: "EXPLORE NOW",
    img: "https://images.ctfassets.net/lzmdclvz8tzc/1h9sxgNDAdW3augTYCwOoT/dc00c43880bfd4aba6bc3ad73f4073de/homepage_teaser_campaigns.jpg?fm=webp&w=2048&q=75",
  },
];

const WorthVisit: React.FC = () => {
  return (
    <section className="w-full bg-[#064633] py-16 px-6 md:px-16">
      <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-10">
        ALSO WORTH YOUR VISIT
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="relative rounded-[30px] overflow-hidden cursor-pointer group"
          >
          
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-[260px] md:h-[360px] object-cover"
            />

            
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

           
            <div className="absolute inset-x-0 bottom-5 flex items-center justify-between px-5">
              
            
              <svg
                className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>

           
              <span className="ml-4 text-white text-lg md:text-xl font-extrabold tracking-wide">
                {card.title}
              </span>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorthVisit;
