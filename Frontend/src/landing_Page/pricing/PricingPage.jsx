import React from "react";
import Hero from "./Hero";
import OpenAccount from "../../OpenAccount";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import Home from "./brokages/Home"
import AccountCharges from "./AccountCharges";
import ChargesExplained from "./ChargesExplained";
function PricingPage() {
  return (
    <>
    <Navbar />
      <Hero />
      <Home />
      <AccountCharges />
      <ChargesExplained />
      <Footer />  
    </>
  );
}

export default PricingPage;