import { Link } from "react-router-dom";
import { Calendar, Gauge, Fuel, Settings } from "lucide-react";
import { Car } from "@/data/cars";
import { ImageWithFallback } from "./ImageWithFallback";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <Link
      to={`/car/${car.id}`}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group border border-gray-200 hover:border-blue-500"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={car.images[0]}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          style={{
            filter: car.sold ? "grayscale(30%) brightness(0.8)" : "none",
          }}
        />

        {/* Sold Banner - Diagonal across the card */}
        {car.sold && (
          <div
            className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center pointer-events-none"
            style={{ zIndex: 10 }}
          >
            <div
              className="transform -rotate-45"
              style={{
                background: "transparent",
                color: "white",
                padding: "12px 80px",
                fontSize: "32px",
                fontWeight: 800,
                letterSpacing: "4px",
                textTransform: "uppercase",
                boxShadow: "none",
                border: "none",
              }}
            >
              SOLD
            </div>
          </div>
        )}

        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-sm"
          style={{
            backgroundColor:
              car.condition === "new"
                ? "var(--primary-orange)"
                : "var(--primary-blue)",
            color: "white",
            fontWeight: 600,
          }}
        >
          {car.condition === "new" ? "New" : "Used"}
        </div>
        {car.featured && !car.sold && (
          <div
            className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm"
            style={{
              backgroundColor: "#fbbf24",
              color: "white",
              fontWeight: 600,
            }}
          >
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className="mb-1 text-xl font-semibold"
          style={{ color: "var(--text-dark)" }}
        >
          {car.year} {car.make} {car.model}
        </h3>
        <div
          className="mb-4 text-xl"
          style={{ color: "var(--primary-blue)", fontWeight: 700 }}
        >
          Ksh. {car.price.toLocaleString()}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--text-light)" }}
          >
            <Calendar className="w-4 h-4" />
            <span>{car.year}</span>
          </div>
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--text-light)" }}
          >
            <Gauge className="w-4 h-4" />
            <span>{car.mileage?.toLocaleString() || "0"} mi</span>
          </div>
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--text-light)" }}
          >
            <Fuel className="w-4 h-4" />
            <span>{car.fuelType}</span>
          </div>
          <div
            className="flex items-center gap-2"
            style={{ color: "var(--text-light)" }}
          >
            <Settings className="w-4 h-4" />
            <span>{car.transmission}</span>
          </div>
        </div>

        {/* View Details Button */}
        <button
          className="w-full py-2.5 rounded-lg transition-all hover:scale-[1.02] border-2"
          style={{
            borderColor: "var(--primary-blue)",
            color: "var(--primary-blue)",
            fontWeight: 600,
          }}
        >
          View Details
        </button>
      </div>
    </Link>
  );
}
