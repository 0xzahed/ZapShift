import React from "react";
import Marquee from "react-fast-marquee";
import amazon from "../assets/brands/amazon.png";
import casio from "../assets/brands/casio.png";
import moonstar from "../assets/brands/moonstar.png";
import randstad from "../assets/brands/randstad.png";
import start_people from "../assets/brands/start_people.png";

const Marquie = () => {
  return (
    <div>
      <h3 className="font-extrabold text-3xl text-center mb-10">We've helped thousands of sales teams</h3>
      <Marquee speed={200} gradient={false} pauseOnHover={true}>
        <img src={amazon} className="mx-10 w-28" />
        <img src={casio} className="mx-10 w-28" />
        <img src={moonstar} className="mx-10 w-28" />
        <img src={randstad} className="mx-10 w-28" />
        <img src={start_people} className="mx-10 w-28" />
      </Marquee>
    </div>
  );
};

export default Marquie;
