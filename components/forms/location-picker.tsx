"use client";

import { useState, useEffect } from "react";
import { Country, State, City } from "country-state-city";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, MapPin, ChevronDown, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface LocationPickerProps {
  country: string;
  state: string;
  city: string;
  onUpdate: (field: "country" | "state" | "city", value: string) => void;
  errors?: {
    country?: string[];
    state?: string[];
    city?: string[];
  };
}

// Custom Searchable Dropdown
function SearchableSelect({
  value,
  onChange,
  options,
  placeholder,
  disabled,
  allowCustom,
}: {
  value: string;
  onChange: (val: string) => void;
  options: { label: string; value: string }[];
  placeholder: string;
  disabled?: boolean;
  allowCustom?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  const selectedLabel = options.find((o) => o.value === value)?.label || value;

  return (
    <div className="relative">
      <Button
        type="button"
        variant="outline"
        disabled={disabled}
        className={cn(
          "w-full justify-between h-9 px-3 mt-1 font-normal",
          !value && "text-muted-foreground"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="truncate">{selectedLabel || placeholder}</span>
        <ChevronDown className="w-4 h-4 opacity-50 shrink-0 ml-2" />
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute z-50 w-full mt-1 bg-popover text-popover-foreground rounded-md border shadow-md overflow-hidden animate-in fade-in-0 zoom-in-95">
            <div className="p-2 border-b">
              <Input
                autoFocus
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 text-sm"
              />
            </div>
            <div className="max-h-[200px] overflow-y-auto p-1">
              {filteredOptions.length === 0 ? (
                allowCustom && search.trim() !== "" ? (
                  <div
                    className="flex items-center justify-between px-2 py-1.5 text-sm rounded-sm hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors"
                    onClick={() => {
                      onChange(search.trim());
                      setIsOpen(false);
                      setSearch("");
                    }}
                  >
                    <span className="truncate">Use &quot;{search}&quot;</span>
                  </div>
                ) : (
                  <div className="py-6 text-center text-sm text-muted-foreground">
                    No results found.
                  </div>
                )
              ) : (
                filteredOptions.map((o) => (
                  <div
                    key={o.value}
                    className={cn(
                      "flex items-center justify-between px-2 py-1.5 text-sm rounded-sm hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors",
                      value === o.value && "bg-accent/50 text-accent-foreground font-medium"
                    )}
                    onClick={() => {
                      onChange(o.value);
                      setIsOpen(false);
                      setSearch("");
                    }}
                  >
                    <span className="truncate">{o.label}</span>
                    {value === o.value && <Check className="w-4 h-4 ml-2 shrink-0" />}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function LocationPicker({
  country,
  state,
  city,
  onUpdate,
  errors = {},
}: LocationPickerProps) {
  const [isFetching, setIsFetching] = useState(false);
  const [hasAutoFetched, setHasAutoFetched] = useState(false);
  const [countries, setCountries] = useState(Country.getAllCountries());
  const [states, setStates] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);

  // We need to store the ISO codes internally to fetch the next level, 
  // but we emit the full string names to the parent for the database.
  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const [selectedStateCode, setSelectedStateCode] = useState("");

  // Sync internal codes if parent changes (e.g. reset or auto-fetch)
  useEffect(() => {
    if (!country) {
      setSelectedCountryCode("");
      setStates([]);
      setSelectedStateCode("");
      setCities([]);
    }
  }, [country]);

  const handleCountryChange = (code: string | null) => {
    if (!code) return;
    setSelectedCountryCode(code);
    const countryData = Country.getCountryByCode(code);
    onUpdate("country", countryData?.name || "");
    
    // Reset state and city
    setSelectedStateCode("");
    onUpdate("state", "");
    onUpdate("city", "");
    
    setStates(State.getStatesOfCountry(code));
    setCities([]);
  };

  const handleStateChange = (code: string | null, forceCountryCode?: string) => {
    if (!code) return;
    const cCode = forceCountryCode || selectedCountryCode;
    setSelectedStateCode(code);
    const stateData = State.getStateByCodeAndCountry(code, cCode);
    onUpdate("state", stateData?.name || "");
    
    // Reset city
    onUpdate("city", "");
    
    setCities(City.getCitiesOfState(cCode, code));
  };

  const handleCityChange = (cityName: string | null) => {
    if (!cityName) return;
    onUpdate("city", cityName);
  };

  const handleAutoFetch = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsFetching(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          // Reverse geocoding using Nominatim (free OpenStreetMap API) without zoom limit for max precision
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
          );
          const data = await response.json();

          if (data && data.address) {
            const countryCode = data.address.country_code?.toUpperCase();
            if (countryCode) {
              handleCountryChange(countryCode);
              
              // Try to match the state
              const stateName = data.address.state || data.address.region;
              if (stateName) {
                const fetchedStates = State.getStatesOfCountry(countryCode);
                const matchedState = fetchedStates.find(
                  (s) => s.name.toLowerCase().includes(stateName.toLowerCase()) || 
                         stateName.toLowerCase().includes(s.name.toLowerCase())
                );
                
                if (matchedState) {
                  handleStateChange(matchedState.isoCode, countryCode);
                  
                  // Try to match the city
                  const cityName = data.address.city || 
                                   data.address.town || 
                                   data.address.village || 
                                   data.address.county || 
                                   data.address.suburb || 
                                   data.address.municipality ||
                                   data.address.district;
                                   
                  if (cityName) {
                    const fetchedCities = City.getCitiesOfState(countryCode, matchedState.isoCode);
                    const matchedCity = fetchedCities.find(
                      (c) => c.name.toLowerCase().includes(cityName.toLowerCase()) ||
                             cityName.toLowerCase().includes(c.name.toLowerCase())
                    );
                    
                    if (matchedCity) {
                      handleCityChange(matchedCity.name);
                    } else {
                      // Fallback: If the exact GPS city isn't in the country-state-city database,
                      // we artificially add it to the dropdown options so the user still gets their exact city!
                      setCities((prev) => [{ name: cityName }, ...prev]);
                      handleCityChange(cityName);
                    }
                  }
                }
              }
            }
            toast.success("Location fetched successfully!");
            setHasAutoFetched(true);
          } else {
            toast.error("Could not determine location from coordinates");
          }
        } catch (error) {
          toast.error("Failed to fetch location data");
          console.error(error);
        } finally {
          setIsFetching(false);
        }
      },
      (error) => {
        setIsFetching(false);
        if (error.code === error.PERMISSION_DENIED) {
          toast.error("Location access denied. Please enter manually.");
        } else {
          toast.error("Unable to retrieve location");
        }
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>Location Details <span className="text-destructive">*</span></Label>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          onClick={handleAutoFetch}
          disabled={isFetching}
          className="h-7 text-xs"
        >
          {isFetching ? (
            <Loader2 className="w-3 h-3 mr-1.5 animate-spin" />
          ) : (
            <MapPin className="w-3 h-3 mr-1.5" />
          )}
          Auto-fetch Location
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Country */}
        <div>
          <SearchableSelect
            value={selectedCountryCode}
            onChange={handleCountryChange}
            options={countries.map(c => ({ label: c.name, value: c.isoCode }))}
            placeholder="Select Country"
          />
          {errors.country && <p className="text-xs text-destructive mt-1">{errors.country[0]}</p>}
        </div>

        {/* State */}
        <div>
          <SearchableSelect
            value={selectedStateCode}
            onChange={handleStateChange}
            options={states.map(s => ({ label: s.name, value: s.isoCode }))}
            placeholder="Select State"
            disabled={!selectedCountryCode}
          />
          {errors.state && <p className="text-xs text-destructive mt-1">{errors.state[0]}</p>}
        </div>

        {/* City */}
        <div>
          <SearchableSelect
            value={city}
            onChange={handleCityChange}
            options={cities.map(c => ({ label: c.name, value: c.name }))}
            placeholder="Select City"
            disabled={!selectedStateCode}
            allowCustom={true}
          />
          {errors.city && <p className="text-xs text-destructive mt-1">{errors.city[0]}</p>}
        </div>
      </div>

      {hasAutoFetched && (
        <p className="text-xs text-muted-foreground animate-in fade-in slide-in-from-top-1">
          Location not quite right? You can manually adjust it using the dropdowns above.
        </p>
      )}
    </div>
  );
}
