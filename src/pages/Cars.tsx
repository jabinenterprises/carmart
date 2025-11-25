import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { carMakes, allCars, type Car } from "@/data/carData";
import { cars } from "@/data/cars";
import { SlidersHorizontal } from "lucide-react";
import { CarCard } from "@/components/CarCard";
import { useCar } from "@/components/hooks/useCar";

const Cars = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(window.location.search);

  const [selectedMake, setSelectedMake] = useState(
    searchParams.get("make") || ""
  );
  const [selectedModel, setSelectedModel] = useState(
    searchParams.get("model") || ""
  );
  // const [selectedModel, setSelectedModel] = useState<string>("");
  const [minYear, setMinYear] = useState(searchParams.get("minYear") || "");
  const [maxYear, setMaxYear] = useState(searchParams.get("maxYear") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [showNew, setShowNew] = useState(true);
  const [showUsed, setShowUsed] = useState(true);
  const [displayCount, setDisplayCount] = useState(10);
  const [showFilters, setShowFilters] = useState(false);

  const { makes, models, fetchModelByMake } = useCar();

  const availableModels =
    carMakes.find((make) => make.id === selectedMake)?.models || [];

  // Reset model when make changes
  useEffect(() => {
    if (selectedMake && !availableModels.includes(selectedModel)) {
      setSelectedModel("");
    }
  }, [selectedMake, selectedModel, availableModels]);

  // Filter cars
  const filteredCars = cars.filter((car) => {
    if (
      selectedMake &&
      car.make.toLowerCase() !==
        carMakes.find((m) => m.id === selectedMake)?.name.toLowerCase()
    ) {
      return false;
    }
    if (selectedModel && car.model !== selectedModel) {
      return false;
    }
    if (minYear && car.year < parseInt(minYear)) {
      return false;
    }
    if (maxYear && car.year > parseInt(maxYear)) {
      return false;
    }
    if (minPrice && car.price < parseInt(minPrice)) {
      return false;
    }
    if (maxPrice && car.price > parseInt(maxPrice)) {
      return false;
    }
    if (!showNew && car.condition === "new") {
      return false;
    }
    if (!showUsed && car.condition === "used") {
      return false;
    }
    return true;
  });

  const displayedCars = filteredCars.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + 10);
  };

  const handleReset = () => {
    setSelectedMake("");
    setSelectedModel("");
    setMinYear("");
    setMaxYear("");
    setMinPrice("");
    setMaxPrice("");
    setShowNew(true);
    setShowUsed(true);
  };

  const handleMakeChange = (value: string) => {
    let upperValue =
      value === "bmw"
        ? value.toUpperCase()
        : value.charAt(0).toUpperCase() + value.slice(1);

    const makeId = makes.find((make) => make.title === upperValue);

    setSelectedMake(value);
    setSelectedModel("");

    fetchModelByMake(makeId.id);

    console.log("value: ", value);
    console.log("upper version: ", upperValue);

    console.log("selectedMake: ", selectedMake);
    console.log("makeId: ", makeId);
  };

  return (
    <div className="bg-muted/20">
      {/* Page Header */}
      <div className="bg-primary text-primary-foreground py-12">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Browse Our Inventory
          </h1>
          <p className="text-xl">
            {filteredCars.length} vehicle
            {filteredCars.length !== 1 ? "s" : ""} available
          </p>
        </div>
      </div>

      <div className="container py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full"
              variant="outline"
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>

          {/* Sidebar Filters */}
          <aside
            className={`lg:w-80 flex-shrink-0 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Filters</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="text-accent"
                  >
                    Reset
                  </Button>
                </div>

                <div className="space-y-6">
                  {/* Make */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Make
                    </label>
                    <Select
                      value={selectedMake}
                      onValueChange={handleMakeChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Makes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Makes</SelectItem>
                        {makes.map((make) => {
                          const makeValue = makes.find(
                            (cmk) => cmk.id === make.id
                          );
                          return (
                            <SelectItem
                              key={makeValue.title.toLowerCase()}
                              value={makeValue.title.toLowerCase()}
                            >
                              {make.title}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Model */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Model
                    </label>
                    <Select
                      value={selectedModel}
                      onValueChange={setSelectedModel}
                      disabled={!selectedMake || selectedMake === "all"}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Models" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Models</SelectItem>
                        {selectedMake &&
                          models.map((model) => (
                            <SelectItem key={model.id} value={model.title}>
                              {model.title}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Year Range */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Year
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={minYear}
                        onChange={(e) => setMinYear(e.target.value)}
                      />
                      <Input
                        type="number"
                        placeholder="Max"
                        value={maxYear}
                        onChange={(e) => setMaxYear(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Price
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                      />
                      <Input
                        type="number"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Condition */}
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Condition
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="new"
                          checked={showNew}
                          onCheckedChange={(checked) =>
                            setShowNew(checked as boolean)
                          }
                        />
                        <label htmlFor="new" className="text-sm cursor-pointer">
                          New
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="used"
                          checked={showUsed}
                          onCheckedChange={(checked) =>
                            setShowUsed(checked as boolean)
                          }
                        />
                        <label
                          htmlFor="used"
                          className="text-sm cursor-pointer"
                        >
                          Used
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Car Grid */}
          <div className="flex-1">
            {displayedCars.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-xl text-muted-foreground">
                  No vehicles found matching your criteria.
                </p>
                <Button
                  onClick={handleReset}
                  className="mt-4"
                  variant="outline"
                >
                  Reset Filters
                </Button>
              </Card>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {displayedCars.map((car) => (
                    <CarCard key={car.id} car={car} />
                    // <Link key={car.id} to={`/cars/${car.id}`}>
                    //   <Card className="overflow-hidden hover:shadow-xl transition-shadow h-full">
                    //     <img
                    //       src={car.image}
                    //       alt={`${car.year} ${car.make} ${car.model}`}
                    //       className="w-full h-48 object-cover"
                    //     />
                    //     <CardContent className="p-4">
                    //       <div className="flex items-center justify-between mb-2">
                    //         <span className="text-xs font-semibold px-2 py-1 bg-accent text-accent-foreground rounded">
                    //           {car.condition.toUpperCase()}
                    //         </span>
                    //         <span className="text-xs text-muted-foreground">
                    //           {car.mileage.toLocaleString()} mi
                    //         </span>
                    //       </div>
                    //       <h3 className="text-xl font-bold mb-2">
                    //         {car.year} {car.make} {car.model}
                    //       </h3>
                    //       <p className="text-2xl font-bold text-primary mb-2">
                    //         ${car.price.toLocaleString()}
                    //       </p>
                    //       <p className="text-sm text-muted-foreground line-clamp-2">
                    //         {car.description}
                    //       </p>
                    //     </CardContent>
                    //   </Card>
                    // </Link>
                  ))}
                </div>

                {displayCount < filteredCars.length && (
                  <div className="text-center">
                    <Button
                      onClick={handleLoadMore}
                      size="lg"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                    >
                      Load More ({filteredCars.length - displayCount} remaining)
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cars;
