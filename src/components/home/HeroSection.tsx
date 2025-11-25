import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";
import SearchFilter from "./SearchFilter";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      // Show full filter after scrolling down a bit
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative container w-full max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
        <div className="text-center w-full mb-2">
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

        <div className="w-full mt-5 flex flex-col gap-5 md:hidden">
          <Button
            size="lg"
            className="w-full bg-accent hover:bg-accent-light text-accent-foreground font-semibold px-8 text-lg h-14 rounded-[10px]"
            onClick={() => navigate("/cars")}
          >
            Browse Cars
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full bg-transparent hover:bg-accent-light text-accent-light hover:text-accent-foreground font-semibold px-8 text-lg h-14 border-[2px] border-accent-light hover:border-none rounded-[10px]"
            onClick={() => navigate("/contact")}
          >
            Get In Touch
          </Button>
        </div>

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
