import React from "react";
import liveTrackingImg from "../assets/live-tracking.png";
import safeDeliveryImg from "../assets/safe-delivery.png";
import callSupportImg from "../assets/safe-delivery.png";

const Traking = () => {
  const features = [
    {
      id: 1,
      title: "Live Parcel Tracking",
      description:
        "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment’s journey and get instant status updates for complete peace of mind.",
      icon: liveTrackingImg,
    },
    {
      id: 2,
      title: "100% Safe Delivery",
      description:
        "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
      icon: safeDeliveryImg,
    },
    {
      id: 3,
      title: "24/7 Call Center Support",
      description:
        "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
      icon: callSupportImg,
    },
  ];

  return (
    <div className="py-12 mt-5">
        <div className="border-t-2 border-dotted mx-96 mb-5"></div>
      <div className="max-w-6xl mx-auto px-4">
        {features.map((item) => (
          <div key={item.id} className="relative mb-8">
            <div className="bg-white rounded-lg shadow-md p-8 flex items-center gap-8">
              {" "}
              <div className="shrink-0 w-40">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="h-32 border-l-2 border-dotted border-gray-300"></div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#0A3A5C] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t-2 border-dotted mx-96 mb-5"></div>
    </div>
  );
};

export default Traking;
