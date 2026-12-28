import React from "react";
import Navbar from "../components/NavBer";
import Herosection from "../components/HeroSection";
import AboutUs from "../components/Aboutus";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";
import OurFeatures from "../components/OurFeatures";
import HowItWorks from "../components/HowItWorks";
import FAQ from "../components/FAQ";

const LandingPage = () => {
  return (
    <div>
      <div className='bg-white'>
        <Navbar />

        <Herosection />

        <ProductGrid />

        <HowItWorks />

        <OurFeatures />

        <AboutUs />

        <FAQ />

        <Footer />
      </div>
    </div>
  );
};

export default LandingPage;
