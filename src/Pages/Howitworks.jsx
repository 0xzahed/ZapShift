import React from "react";
import delivery1 from "../assets/delivery-van.png";
import delivery2 from "../assets/delivery-van.png";
import delivery3 from "../assets/delivery-van.png";
import delivery4 from "../assets/delivery-van.png";
const Howitworks = () => {
  const data = [
    {
      id: 1,
      title: "Booking Pick & Drop",
      description:
        "Book a pickup easily and our rider will collect your parcel from your doorstep and deliver it safely.",
      icon: delivery1,
    },
    {
      id: 2,
      title: "Cash On Delivery",
      description:
        "Allow your customers to pay on delivery — secure COD handling with instant payment updates.",
      icon: delivery2,
    },
    {
      id: 3,
      title: "Delivery Hub",
      description:
        "Your parcels reach our processing hub where they are sorted, scanned and moved for fast delivery.",
      icon: delivery3,
    },
    {
      id: 4,
      title: "Booking SME & Corporate",
      description:
        "Tailored delivery solutions designed specifically for SMEs and corporate businesses with bulk shipment support.",
      icon: delivery4,
    },
  ];

  return (
    <div className="flex gap-10 w-full mx-auto px-10">
      {data.map((item) => (
        <div key={item.id} className="p-6 bg-white rounded-2xl shadow-sm">
          <img src={item.icon} alt="" className="w-10 mb-4" />
          <h3 className="font-semibold text-lg">{item.title}</h3>
          <p className="text-gray-600 mt-2">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Howitworks;
