import { useState } from "react";
import "./App.css";
import Header from "./Component/Header";
import Part1 from "./Component/Part1";
import Trendyplant from "./Component/Trendyplant";
import Sellplant from "./Component/Sellplant";
import CustomerReview from "./Component/CustomerReview";
import OurBest from "./Component/OurBest";
import Footer from "./Component/Footer";

function App() {
  return (
    <>
      <div className="bg-[#1B2316]">
        <div className="bg-[url(bgImage.jpg)] bg-cover bg-center w-auto ">
          <Header></Header>
          <Part1></Part1>
          <Trendyplant></Trendyplant>
        </div>

        <Sellplant></Sellplant>
        <CustomerReview></CustomerReview>
        <OurBest></OurBest>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
