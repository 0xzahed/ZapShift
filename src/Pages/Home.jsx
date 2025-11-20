import React from "react";
import Header from "../Components/Header";
import Howitworks from "./Howitworks";
import Service from "./Service";
import Marquie from "./Marquie";
import Traking from "./Traking";
import CustomerSatisfaction from "./CustomerSatisfaction";
import Review from "./Review";
import Faq from "./Faq";

const Home = () => {
  return (
    <div>
        <Header></Header>
        <Howitworks></Howitworks>
        <Service></Service>
        <Marquie></Marquie>
        <Traking></Traking>
        <CustomerSatisfaction></CustomerSatisfaction>
        <Review></Review>
        <Faq></Faq>
    </div>
  )
};

export default Home;
