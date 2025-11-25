import { cars } from "@/data/cars";
import { CarCard } from "@/components/CarCard";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";

const FeaturedCars = () => {
  const featuredCars = cars.filter((car) => car.featured).slice(0, 6);
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            style={{ color: "var(--text-dark)" }}
            className="text-[2rem] font-bold"
          >
            Featured <span className="text-accent">Vehicles</span>
          </h2>
          <p className="mt-3 text-xl" style={{ color: "var(--text-light)" }}>
            Handpicked premium vehicles ready for their next owner
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Button
            onClick={() => navigate("/cars")}
            size="lg"
            className="bg-accent hover:bg-accent-light text-accent-foreground font-semibold px-8 text-lg h-14 "
          >
            View All Vehicles
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
          {/* <Link to="/cars">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              View All Vehicles
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>            
          </Link> */}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
