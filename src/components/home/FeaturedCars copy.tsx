import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sampleCars } from "@/data/carData";
import car1Image from "@/assets/car-1.jpg";
import car2Image from "@/assets/car-2.jpg";
import car3Image from "@/assets/car-3.jpg";

const carImages = [car1Image, car2Image, car3Image];

const FeaturedCars = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          Featured <span className="text-accent">Vehicles</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Check out our handpicked selection of premium vehicles
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {sampleCars.map((car, index) => (
            <Card
              key={car.id}
              className="overflow-hidden hover-lift cursor-pointer group"
              onClick={() => navigate(`/cars/${car.id}`)}
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={carImages[index]}
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                  Featured
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-foreground">
                  {car.year} {car.make} {car.model}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span>{car.mileage.toLocaleString()} mi</span>
                  <span>•</span>
                  <span>{car.transmission}</span>
                  <span>•</span>
                  <span>{car.fuelType}</span>
                </div>
                <p className="text-3xl font-bold text-primary">
                  ${car.price.toLocaleString()}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full bg-primary hover:bg-primary-light text-primary-foreground">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate("/cars")}
            size="lg"
            className="bg-accent hover:bg-accent-light text-accent-foreground font-semibold px-8"
          >
            View All Vehicles
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
