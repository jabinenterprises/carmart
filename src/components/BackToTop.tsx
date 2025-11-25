import { useState, useEffect } from "react";
import { Car } from "lucide-react";
import { Button } from "@/components/ui/button";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.scrollY;
      const threshold = window.innerHeight * 0.1; // 10% of viewport height

      if (scrolled > threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    setIsAnimating(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    // Reset animation after scroll completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  return (
    <Button
      onClick={scrollToTop}
      className={`fixed bottom-[15px] right-[15px] md:bottom-8 md:right-8 z-50 h-[80px] w-[80px] rounded-full bg-transparent hover:bg-transparent transition-all duration-300 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-16 opacity-0 pointer-events-none"
      } ${isAnimating ? "-translate-y-96 opacity-0" : ""}`}
      size="icon"
      aria-label="Back to top"
    >
      <img src="/car-top-view.png" alt="" className="w-full h-auto" />
    </Button>
  );
};

export default BackToTop;
