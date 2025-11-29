import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../redux/store/hooks";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#064633] text-white shadow-lg">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
     
        <div className="flex items-center">
          <img
            src="https://cdn.cookielaw.org/logos/aa8ffa3e-3f9c-4a3e-99de-87188f52f231/0190550d-ce85-70df-b988-431238cf4821/0a6f4ee3-04b5-4f8b-bc00-7d463714554b/branding_api_logo.png"
            alt="Jägermeister Logo"
            className="h-8 w-auto object-contain"
          />
        </div>

      
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 transform gap-2 md:flex">
          {[
            { label: "Shop", dropdown: true },
            { label: "Products", dropdown: true },
            { label: "Our Story" },
            { label: "Drinks" },
            { label: "Exploration" },
          ].map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition hover:bg-white/20"
            >
              {item.label}
              {item.dropdown && (
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
                </svg>
              )}
            </button>
          ))}
        </nav>

        
        <div className="ml-auto flex items-center gap-4">
          
          <button
            onClick={() => navigate("/login")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
              <path d="M4 20a8 8 0 0116 0" />
            </svg>
          </button>

      
          <button
            className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 transition-colors hover:bg-white/20"
            onClick={() => navigate("/cart")}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M6 6h15l-1.5 9h-13z" />
              <path d="M6 6L5 3H3" />
              <circle cx="9" cy="19" r="1.5" />
              <circle cx="18" cy="19" r="1.5" />
            </svg>
            <span className="text-sm font-semibold">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
