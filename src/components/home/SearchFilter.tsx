import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import { useCar } from "@/components/hooks/useCar";

const SearchFilter = () => {
  const navigate = useNavigate();
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [minYear, setMinYear] = useState<string>("");
  const [maxYear, setMaxYear] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const { makes, models, fetchModelByMake } = useCar();

  const handleSearch = () => {
    // Navigate to cars page with filters as query params
    const params = new URLSearchParams();
    if (selectedMake) params.append("make", selectedMake);
    if (selectedModel) params.append("model", selectedModel);
    if (minYear) params.append("minYear", minYear);
    if (maxYear) params.append("maxYear", maxYear);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);

    navigate(`/cars?${params.toString()}`);
  };

  const handleMakeChange = (value: string) => {
    // const makeId = makes.find(
    //   (make) => make.title === value.charAt(0).toUpperCase() + value.slice(1)
    // );
    let upperValue = value.charAt(0).toUpperCase() + value.slice(1);

    const makeId = makes.find((make) => make.title === upperValue);

    setSelectedMake(value);
    setSelectedModel("");

    fetchModelByMake(makeId.id);

    console.log("selectedMake: ", selectedMake);
    console.log("makeId: ", makeId);
  };

  return (
    <div className="bg-card rounded-lg shadow-xl p-6 hidden md:block">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="make" className="mb-2 font-semibold">
            Make
          </Label>
          <Select value={selectedMake} onValueChange={handleMakeChange}>
            <SelectTrigger className="w-full bg-background">
              <SelectValue placeholder="Select Make" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {makes.map((make) => {
                const makeVal = makes.find((mk) => mk.id === make.id);
                return (
                  <SelectItem
                    key={make.title}
                    value={makeVal.title.toLowerCase()}
                  >
                    {make.title}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="model" className="mb-2 font-semibold">
            Model
          </Label>
          <Select
            value={selectedModel}
            onValueChange={setSelectedModel}
            disabled={!selectedMake}
          >
            <SelectTrigger className="w-full bg-background">
              <SelectValue placeholder="Select Model" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {selectedMake &&
                models?.map((model) => (
                  <SelectItem key={model.id} value={model.title}>
                    {model.title}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        {/* Min Year */}
        <div>
          <Label htmlFor="minYear" className="mb-2 font-semibold">
            Year From
          </Label>
          <Input
            type="number"
            placeholder="Min Year"
            value={minYear}
            onChange={(e) => setMinYear(e.target.value)}
            className="bg-background"
            min="1990"
            max={new Date().getFullYear()}
          />
        </div>

        {/* Max Year */}
        <div>
          <Label htmlFor="maxYear" className="mb-2 font-semibold">
            Yeae To
          </Label>
          <Input
            type="number"
            placeholder="Max Year"
            value={maxYear}
            onChange={(e) => setMaxYear(e.target.value)}
            className="bg-background"
            min="1990"
            max={new Date().getFullYear()}
          />
        </div>

        {/* Min Price */}
        <div>
          <Label htmlFor="minPrice" className="mb-2 font-semibold">
            Price From
          </Label>
          <Input
            type="number"
            placeholder="Min Price (Ksh)"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="bg-background"
            min="0"
          />
        </div>

        {/* Max Price */}
        <div>
          <Label htmlFor="maxPrice" className="mb-2 font-semibold">
            Price To
          </Label>
          <Input
            type="number"
            placeholder="Max Price (Ksh)"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="bg-background"
            min="0"
          />
        </div>
      </div>

      <Button
        onClick={handleSearch}
        className="w-full mt-4 bg-accent hover:bg-accent-light text-accent-foreground font-semibold text-lg h-12"
      >
        <Search className="mr-2 h-5 w-5" />
        Search Vehicles
      </Button>
    </div>
  );
};

export default SearchFilter;
