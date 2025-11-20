import React from "react";
import banner from "../assets/be-a-merchant-bg.png";
import box from "../assets/location-merchant.png";

const CustomerSatisfaction = () => {
  return (
    <div className="w-full max-w-6xl mx-auto bg-secondary rounded-4xl text-white p-10 flex items-center justify-between relative overflow-hidden">

      <img
        src={banner}
        alt="banner"
        className="absolute top-0 left-0 w-full h-full object-cover rounded-4xl opacity-40 pointer-events-none"
      />

      <div className="relative z-10 max-w-xl space-y-5">
        <h3 className="text-3xl font-bold leading-snug">
          Merchant and Customer Satisfaction <br />
          is Our First Priority
        </h3>

        <p className="text-gray-200 leading-relaxed">
          We offer the lowest delivery charge with the highest value along with
          100% safety of your product. ZapShift courier delivers your parcels in
          every corner of Bangladesh right on time.
        </p>

        <div className="flex gap-5 pt-2">
          <button className="bg-[#D5F46B] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#c5e85e] transition">
            Become a Merchant
          </button>

          <button className="border border-[#D5F46B] text-[#D5F46B] px-6 py-3 rounded-full font-semibold hover:bg-[#D5F46B] hover:text-black transition">
            Earn with ZapShift Courier
          </button>
        </div>
      </div>

      <img
        src={box}
        alt="merchant-box"
        className="relative z-10 w-[380px] mr-4"
      />
    </div>
  );
};

export default CustomerSatisfaction;
