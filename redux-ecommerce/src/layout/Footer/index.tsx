import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#063d2e] relative text-white px-6 md:px-16 py-20">

   
      <div className="flex justify-center mb-16 opacity-10 pointer-events-none">
        <img
          src="https://cdn.cookielaw.org/logos/aa8ffa3e-3f9c-4a3e-99de-87188f52f231/0190550d-ce85-70df-b988-431238cf4821/0a6f4ee3-04b5-4f8b-bc00-7d463714554b/branding_api_logo.png"
          alt="Jägermeister Logo"
          className="w-[75%] md:w-[55%] object-contain"
        />
      </div>

     
      <div className="relative mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-12">

        
        <div>
          <h3 className="font-bold tracking-wide mb-4 text-sm">SHOP</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li>FAQ & Contact</li>
            <li>Terms & Conditions Shop</li>
            <li>Shipping Policy</li>
            <li>Return Policy</li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-bold tracking-wide mb-4 text-sm">
            GENERAL INFORMATION
          </h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li>Contact</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions Website</li>
            <li>Imprint</li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-bold tracking-wide mb-4 text-sm">
            CORPORATE INFORMATION
          </h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li>Corporate Website</li>
            <li>Careers</li>
            <li>Marketing Code</li>
          </ul>
        </div>

      
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="font-bold tracking-wide mb-4 text-sm">
              ADDITIONAL INFORMATION
            </h3>
            <ul className="space-y-2 text-gray-200 text-sm">
              <li>Cooling</li>
            </ul>
          </div>

          <div className="space-y-4 mt-10">
            <div className="flex items-center gap-2 text-gray-200 text-sm cursor-pointer">
              <span className="text-lg"></span>
              Global Website
            </div>

            <p className="text-gray-200 text-sm cursor-pointer">
              Cookie Settings
            </p>

            <div className="text-xl cursor-pointer"></div>
             
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
