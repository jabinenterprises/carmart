import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Check,
  Phone,
  Mail,
  Settings,
  Fuel,
  Gauge,
  Calendar,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cars } from "@/data/cars";
import { ImageWithFallback } from "@/components/ImageWithFallback";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);

  const [selectedImage, setSelectedImage] = useState(0);

  if (!car) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Car Not Found</h1>
          <Button onClick={() => navigate("/cars")}>Back to Inventory</Button>
        </div>
      </div>
    );
  }

  // Get related cars (same make or similar price range)
  const relatedCars = cars
    .filter(
      (c) =>
        c.id !== car.id &&
        (c.make === car.make || Math.abs(c.price - car.price) < 20000)
    )
    .slice(0, 6);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Car Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-2">
          {/* Image Gallery */}
          <div>
            <div className="mb-4 rounded-lg overflow-hidden bg-muted">
              <ImageWithFallback
                src={car.images[selectedImage]}
                alt={`${car.make} ${car.model}`}
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="grid grid-cols-6 gap-2">
              {car.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-accent"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Car Details */}
          <div className="p-6 border-t lg:border-t-0 lg:border-l border-gray-200">
            <div
              className="inline-block px-3 py-1 rounded-full text-sm mb-4"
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

            <h1
              className="mb-2 text-3xl font-bold"
              style={{ color: "var(--text-dark)" }}
            >
              {car.year} {car.make} {car.model}
            </h1>

            <p className="mb-2 text-base text-muted-foreground">
              Ref No: TC6996GT546
            </p>

            <div
              className="text-2xl mb-6"
              style={{ color: "var(--primary-orange)", fontWeight: 700 }}
            >
              Ksh. {car.price.toLocaleString()}
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-gray-200">
              <div className="flex flex-col items-center justify-center">
                <img
                  src="/gas-station.png"
                  alt=""
                  className="w-[25px] h-auto"
                />
                <p className="text-sm">Fuel</p>
                <p className="text-base font-semibold">Petrol</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <img src="/odometer.png" alt="" className="w-[25px] h-auto" />
                <p className="text-sm">Mileage</p>
                <p className="text-base font-semibold">1200 kms</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <img src="/engine.png" alt="" className="w-[25px] h-auto" />
                <p className="text-sm">Engine</p>
                <p className="text-base font-semibold">590</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <img
                  src="/transmission.png"
                  alt=""
                  className="w-[25px] h-auto"
                />
                <p className="text-sm">Transmission</p>
                <p className="text-base font-semibold">Automtic</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <img src="/car-side.png" alt="" className="w-[25px] h-auto" />
                <p className="text-sm">Body Type</p>
                <p className="text-base font-semibold">Sedan</p>
              </div>

              <div className="flex flex-col items-center justify-center">
                <img src="/stopwatch.png" alt="" className="w-[25px] h-auto" />
                <p className="text-sm">Acceleration</p>
                <p className="text-base font-semibold">3.5 seconds</p>
              </div>
            </div>

            {/* Key Features */}
            <div className="mb-8">
              <h3 className="mb-4" style={{ color: "var(--text-dark)" }}>
                Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {car.features.slice(0, 6).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2"
                    style={{ color: "var(--text-dark)" }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: "var(--primary-orange)" }}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Contact Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #0066cc, #004999)",
                  color: "white",
                  fontWeight: 600,
                }}
              >
                <Mail className="w-5 h-5" />
                Email Us
              </Link>
              <a
                href="tel:+254712345678"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 transition-all hover:scale-105"
                style={{
                  borderColor: "var(--primary-orange)",
                  color: "var(--primary-orange)",
                  fontWeight: 600,
                }}
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Detailed Specifications */}
        <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 mb-12">
          <h2 className="mb-6" style={{ color: "var(--text-dark)" }}>
            Detailed Specifications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Vehicle Info */}
            <div>
              <h4
                className="mb-4 flex items-center gap-2"
                style={{ color: "var(--primary-blue)" }}
              >
                <Package className="w-5 h-5" />
                Vehicle Information
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Make</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.make}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Model</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.model}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Year</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.year}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Body Type</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.bodyType}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Color</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.color}
                  </span>
                </div>
              </div>
            </div>

            {/* Performance */}
            <div>
              <h4
                className="mb-4 flex items-center gap-2"
                style={{ color: "var(--primary-blue)" }}
              >
                <Settings className="w-5 h-5" />
                Performance & Efficiency
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Engine</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.engine}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>
                    Transmission
                  </span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.transmission}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Drivetrain</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.drivetrain}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Fuel Type</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.fuelType}
                  </span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span style={{ color: "var(--text-light)" }}>Condition</span>
                  <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                    {car.condition === "new" ? "New" : "Used"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="mb-4" style={{ color: "var(--text-dark)" }}>
              Description
            </h4>
            <p style={{ color: "var(--text-light)" }}>{car.description}</p>
          </div>

          {/* All Features */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="mb-4" style={{ color: "var(--text-dark)" }}>
              All Features
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {car.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2"
                  style={{ color: "var(--text-dark)" }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "var(--primary-orange)" }}
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
