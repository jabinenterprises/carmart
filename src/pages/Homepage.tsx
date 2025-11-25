import React from "react";
import HeroSection from "@/components/home/HeroSection";
import BrandLogos from "@/components/home/BrandLogos";
import FeaturedCars from "@/components/home/FeaturedCars";
import HowToFinance from "@/components/home/HowToFinance";
import Testimonials from "@/components/home/Testimonials";
import CTASections from "@/components/home/CTASections";

const Homepage = () => {
  return (
    <div className="">
      <HeroSection />
      <BrandLogos />
      <FeaturedCars />
      <HowToFinance />
      <Testimonials />
      <CTASections />
    </div>
  );
};

export default Homepage;
