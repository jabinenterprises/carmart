import { Link } from "react-router-dom";
import { carMakes } from "@/data/carData";

// const brands = [
//   { name: "Toyota", logo: "🚗" },
//   { name: "Honda", logo: "🚙" },
//   { name: "Ford", logo: "🚕" },
//   { name: "Chevrolet", logo: "🚐" },
//   { name: "BMW", logo: "🏎️" },
//   { name: "Mercedes", logo: "🚓" },
//   { name: "Audi", logo: "🚔" },
//   { name: "Nissan", logo: "🚖" },
// ];

// const carMakes = [
//   { id: "1", name: "Toyota", logo: "/logos/toyota.png" },
//   { id: "2", name: "Honda", logo: "/logos/honda.png" },
//   { id: "3", name: "Ford", logo: "/logos/ford.png" },
//   { id: "4", name: "Chevrolet", logo: "/logos/chevrolet.png" },
//   { id: "5", name: "BMW", logo: "/logos/bmw.png" },
//   { id: "6", name: "Mercedes", logo: "/logos/mercedes-benz.png" },
//   { id: "7", name: "Audi", logo: "/logos/audi.png" },
//   { id: "8", name: "Nissan", logo: "/logos/nissan.png" },
//   { id: "9", name: "Subaru", logo: "/logos/subaru.png" },
// ];

const BrandLogos = () => {
  return (
    <>
      {/* Car Brands Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Browse by <span className="text-accent">Brand</span>
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {carMakes.map((make) => (
              <Link
                key={make.id}
                to={`/cars?make=${make.id}`}
                className="bg-card p-6 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col items-center justify-center"
              >
                <div className="w-full h-[80%] flex items-center justify-center mb-2">
                  <img src={make.logo} alt="" className="w-full h-auto" />
                </div>
                <div className="w-full h-[20%] text-center">
                  <span className="text-base md:text-lg font-semibold text-card-foreground mt-2">
                    {make.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* <section className="py-16 bg-secondary ">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Explore Top <span className="text-accent">Brands</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
            {brands.map((brand, index) => (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center p-6 bg-card rounded-lg hover-lift hover:shadow-md transition-all cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-5xl mb-3">{brand.logo}</span>
                <span className="text-sm font-medium text-foreground">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </>
  );
};

export default BrandLogos;
