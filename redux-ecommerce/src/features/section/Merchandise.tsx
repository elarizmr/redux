import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

import { useAppDispatch } from "../../redux/store/hooks";
import { addToCart } from "../../redux/store/cartSlice";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000";

const Merchandise: React.FC = () => {
  const [products, setProducts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();


  const [miniCartItem, setMiniCartItem] = React.useState<any | null>(null);
  const [isMiniCartOpen, setIsMiniCartOpen] = React.useState(false);

 
  const handleAddToCart = (item: any) => {
    dispatch(
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        img: item.img,
      })
    );

    setMiniCartItem(item);
    setIsMiniCartOpen(true);

   
    setTimeout(() => {
      setIsMiniCartOpen(false);
    }, 4000);
  };

  React.useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${API_URL}/products`);
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        console.log("PRODUCTS FROM API:", data);
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError("Productları yükləmək mümkün olmadı.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="w-full bg-[#064633] py-20 px-6 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[40px] bg-[#05402f]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: "url('https://www.jagermeister.com/img/font.svg')" }}
          />

          <div className="relative z-10 p-8 md:p-14">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              SHOP NOW: JÄGERMEISTER MERCHANDISE
            </h2>

            <p className="mt-3 text-gray-200 text-base md:text-lg max-w-2xl">
              Check out our Jägermeister apparel and limited editions products!
            </p>

            
            {loading && (
              <p className="mt-6 text-sm text-gray-200">
                Loading products...
              </p>
            )}

            {error && (
              <p className="mt-6 text-sm text-red-300">
                {error}
              </p>
            )}

            {!loading && !error && (
              <div className="mt-10">
                <Swiper
                  modules={[Navigation, Autoplay]}
                  navigation={{
                    nextEl: ".arrow-right",
                    prevEl: ".arrow-left",
                  }}
                  loop
                  speed={600}
                  autoplay={{ delay: 3500, disableOnInteraction: false }}
                  breakpoints={{
                    0: { slidesPerView: 1.1, spaceBetween: 16 },
                    640: { slidesPerView: 1.6, spaceBetween: 20 },
                    1024: { slidesPerView: 3, spaceBetween: 32 },
                  }}
                >
                  {products.map((item: any) => (
                    <SwiperSlide key={item.id}>
                      <div className="group flex flex-col">
                        <div className="relative rounded-3xl p-8 bg-[#073d2d]/90 backdrop-blur overflow-hidden transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
                          <div
                            className="absolute inset-0 bg-cover bg-center opacity-15"
                            style={{
                              backgroundImage:
                                "url('https://www.jagermeister.com/img/font.svg')",
                            }}
                          />
                          <div className="relative z-10 flex items-center justify-center">
                            <img
                              src={item.img}
                              alt={item.name}
                              className="h-96 object-contain drop-shadow-xl"
                            />
                          </div>
                        </div>

                        <div className="mt-5 flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold tracking-wide text-white">
                              {item.name}
                            </h3>
                            <p className="text-gray-300 text-sm md:text-base">
                              {item.price}
                            </p>
                          </div>

                          <button
                            className="shrink-0 rounded-full border border-white px-4 py-2 text-[10px] md:text-xs font-semibold uppercase tracking-[0.18em] text-white/90 hover:bg-white hover:text-[#05402f] transition-colors"
                            onClick={() => handleAddToCart(item)}
                          >
                            Add to cart
                          </button>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}

            <div className="absolute top-8 right-8 flex gap-3">
              <button className="arrow-left flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#05402f] transition">
                ←
              </button>
              <button className="arrow-right flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#05402f] transition">
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      
      {isMiniCartOpen && miniCartItem && (
        <div className="fixed right-4 top-24 z-50 w-full max-w-xs md:max-w-sm">
          <div className="rounded-[32px] bg-[#064633] shadow-2xl border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-[#05402f]">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                Added to basket
              </span>
              <button
                className="h-7 w-7 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                onClick={() => setIsMiniCartOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="flex gap-4 px-5 py-4">
              <div className="flex-shrink-0 rounded-2xl bg-[#053727] p-2">
                <img
                  src={miniCartItem.img}
                  alt={miniCartItem.name}
                  className="h-16 w-14 object-contain"
                />
              </div>
              <div className="flex-1 text-white text-sm">
                <p className="font-semibold">{miniCartItem.name}</p>
                <p className="mt-1 text-xs text-gray-200">
                  Size: XS
                </p>
                <p className="mt-1 text-sm font-bold">
                  {miniCartItem.price}
                </p>
                <p className="mt-1 text-xs text-gray-300">
                  Quantity: 1
                </p>
              </div>
            </div>

            <div className="px-5 pb-4 space-y-3">
              <button
                className="w-full rounded-full bg-white py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#064633] hover:bg-[#ffe7d3] transition"
                onClick={() => navigate("/cart")}
              >
                Checkout
              </button>
              <button
                className="w-full rounded-full border border-white py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#064633] transition"
                onClick={() => navigate("/cart")}
              >
                Go to basket
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Merchandise;
