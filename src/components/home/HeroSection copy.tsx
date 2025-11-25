import { useState, useEffect } from "react";
import heroImage from "@/assets/hero-bg.jpg";
import SearchFilter from "./SearchFilter";

const HeroSection = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show full filter after scrolling down a bit
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
        <div className="max-w-2xl mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in">
            Find Your Perfect <span className="text-accent">Drive</span>
          </h1>
          <p
            className="text-xl text-primary-foreground/90 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Discover premium vehicles at unbeatable prices. Your dream car is
            just a search away.
          </p>
        </div>

        {/* Search Filter - Initially partially hidden */}
        <div
          className={`transition-all duration-500 ${
            scrolled ? "translate-y-0 opacity-100" : "translate-y-8 opacity-90"
          }`}
        >
          <SearchFilter />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
