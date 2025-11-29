import React from "react";


import { useAppDispatch, useAppSelector } from "../../../redux/store/hooks";
import { addToCart, decreaseQuantity, removeFromCart } from "../../../redux/store/cartSlice";


const parsePrice = (price: string): number => {
  const cleaned = price.replace(/[^\d.,]/g, "").replace(",", ".");
  const num = Number(cleaned);
  return isNaN(num) ? 0 : num;
};

const formatPrice = (value: number): string => `€${value.toFixed(2)}`;

const Cart: React.FC = () => {
  const dispatch = useAppDispatch();
  
  const items = useAppSelector((state) => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0
  );

  const handleIncrease = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;

    dispatch(
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        img: item.img,
      })
    );
  };

  const handleDecrease = (id: string) => {
    dispatch(decreaseQuantity(id));
  };

  const handleRemove = (id: string) => {
    dispatch(removeFromCart(id));
  };

  return (
    <section className="min-h-screen w-full bg-[#064633] px-6 py-10 md:px-16 md:py-16">
      <div className="mx-auto max-w-7xl">
      
        <h1 className="mb-10 text-4xl font-extrabold tracking-[0.18em] text-white md:text-6xl">
          CART
        </h1>

        {items.length === 0 ? (
          <p className="text-lg text-gray-100">
            Your cart is empty. Go grab some ice-cold merch 
          </p>
        ) : (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            
            <div className="flex-1 space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-[40px] bg-[#c65a16] px-6 py-6 text-white shadow-xl md:px-10 md:py-8 lg:flex-row lg:items-center lg:gap-8"
                >
                  
                  <div className="mb-4 flex-shrink-0 rounded-[30px] bg-[#b44f10] p-3 md:p-4 lg:mb-0">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-32 w-28 object-contain md:h-40 md:w-32"
                    />
                  </div>

              
                  <div className="flex-1">
                    <h2 className="text-lg font-bold md:text-xl">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm opacity-90">Size: XS</p>

                    <button
                      type="button"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-[#ffe7d3]"
                      onClick={() => handleRemove(item.id)}
                    >
                      <span className="text-base"></span>
                      <span>Remove</span>
                    </button>
                  </div>

                  
                  <div className="mt-4 flex items-center justify-between gap-6 lg:mt-0 lg:flex-col lg:items-end">
                   
                    <div className="flex items-center gap-6 rounded-full border border-white px-4 py-2 text-sm md:px-6 md:py-2.5">
                      <button
                        type="button"
                        className="text-lg leading-none"
                        onClick={() => handleDecrease(item.id)}
                      >
                        –
                      </button>
                      <span className="min-w-[1.5rem] text-center text-base font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="text-lg leading-none"
                        onClick={() => handleIncrease(item.id)}
                      >
                        +
                      </button>
                    </div>

                   
                    <p className="text-base font-bold md:text-lg">
                      {item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            
            <aside className="w-full max-w-sm rounded-[40px] bg-[#c65a16] px-6 py-6 text-white shadow-xl md:px-8 md:py-8 lg:sticky lg:top-8">
              <div className="flex justify-between text-sm font-semibold md:text-base">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="mt-4 text-sm font-semibold md:text-base">
                <p>Shipping</p>
                <div className="mt-3 flex items-start gap-3 rounded-[20px] bg-[#b44f10] px-4 py-3 text-xs md:text-sm">
                  <span className="mt-0.5 text-lg"></span>
                  <span>Shipping costs will be calculated in checkout</span>
                </div>
              </div>

              <div className="my-6 h-px bg-white/30" />

              <div className="flex items-center justify-between text-base font-extrabold md:text-lg">
                <span>TOTAL</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs opacity-90 md:text-sm">
                Taxes will be shown in checkout
              </p>

              <button
                type="button"
                className="mt-6 w-full rounded-full bg-white py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#c65a16] transition hover:bg-[#ffe7d3] md:text-sm"
              >
                CHECKOUT
              </button>

              <div className="my-6 h-px bg-white/30" />

              <div className="flex items-center justify-between text-xs md:text-sm">
                <span>Code</span>
                <button
                  type="button"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white text-lg leading-none"
                >
                  +
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
