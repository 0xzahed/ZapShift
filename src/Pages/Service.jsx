import React from "react";
import serive1 from "../assets/service.png";
import serive2 from "../assets/service.png";
import serive3 from "../assets/service.png";
import serive4 from "../assets/service.png";
import serive5 from "../assets/service.png";
import serive6 from "../assets/service.png";

const Service = () => {
  const services = [
    {
      id: 1,
      title: "Express & Standard Delivery",
      description:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
      icon: serive1,
      highlight: false,
    },
    {
      id: 2,
      title: "Nationwide Delivery",
      description:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
      icon: serive2,
      highlight: true, 
    },
    {
      id: 3,
      title: "Fulfillment Solution",
      description:
        "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
      icon: serive3,
      highlight: false,
    },
    {
      id: 4,
      title: "Cash on Home Delivery",
      description:
        "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
      icon: serive4,
      highlight: false,
    },
    {
      id: 5,
      title: "Corporate Service / Contract In Logistics",
      description:
        "Customized corporate services which include warehouse and inventory management support.",
      icon: serive5,
      highlight: false,
    },
    {
      id: 6,
      title: "Parcel Return",
      description:
        "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
      icon: serive6,
      highlight: false,
    },
  ];

  return (
    <div className="bg-secondary m-10 rounded-4xl pb-20">
      <h3 className="text-white font-medium text-lg text-center pt-10">
        Our Service
      </h3>

      <p className="text-white text-center max-w-2xl mx-auto mt-2">
        Enjoy fast, reliable parcel delivery with real-time tracking and zero
        hassle. From personal packages to business shipments — we deliver on
        time, every time.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-6 mt-12 mx-10">
        {services.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col items-center justify-start 
              rounded-2xl p-10 gap-4 w-full h-auto mx-auto 
              shadow-sm hover:shadow-md transition 
              ${
                item.highlight
                  ? "bg-[#D5F46B]" 
                  : "bg-white"
              }
            `}
          >
            <img src={item.icon} alt="" className="w-16" />
            <h3 className="font-bold text-xl text-center">{item.title}</h3>
            <p className="text-center font-medium text-gray-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
