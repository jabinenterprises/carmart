import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { carMakes, carModels } from "@/data/carData";

const SearchFilter = () => {
  const navigate = useNavigate();
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [minYear, setMinYear] = useState<string>("");
  const [maxYear, setMaxYear] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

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
    setSelectedMake(value);
    setSelectedModel(""); // Reset model when make changes
  };

  return (
    <div className="bg-card rounded-lg shadow-xl p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Make */}
        <Select value={selectedMake} onValueChange={handleMakeChange}>
          <SelectTrigger className="w-full bg-background">
            <SelectValue placeholder="Select Make" />
          </SelectTrigger>
          <SelectContent className="bg-popover z-50">
            {carMakes.map((make) => (
              <SelectItem key={make.value} value={make.value}>
                {make.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Model - disabled until make is selected */}
        <Select value={selectedModel} onValueChange={setSelectedModel} disabled={!selectedMake}>
          <SelectTrigger className="w-full bg-background">
            <SelectValue placeholder="Select Model" />
          </SelectTrigger>
          <SelectContent className="bg-popover z-50">
            {selectedMake && carModels[selectedMake]?.map((model) => (
              <SelectItem key={model.value} value={model.value}>
                {model.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Min Year */}
        <Input
          type="number"
          placeholder="Min Year"
          value={minYear}
          onChange={(e) => setMinYear(e.target.value)}
          className="bg-background"
          min="1990"
          max={new Date().getFullYear()}
        />

        {/* Max Year */}
        <Input
          type="number"
          placeholder="Max Year"
          value={maxYear}
          onChange={(e) => setMaxYear(e.target.value)}
          className="bg-background"
          min="1990"
          max={new Date().getFullYear()}
        />

        {/* Min Price */}
        <Input
          type="number"
          placeholder="Min Price ($)"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="bg-background"
          min="0"
        />

        {/* Max Price */}
        <Input
          type="number"
          placeholder="Max Price ($)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="bg-background"
          min="0"
        />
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
