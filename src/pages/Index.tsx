import ProfileHeader from "@/components/ProfileHeader";
import { HeroSection } from "@/components/HeroSection";
import { DestinationCard } from "@/components/DestinationCard";
import { BottomNavigation } from "@/components/BottomNavigation";
import nashikData from "@/data/nashik.json";
import hotelsData from "@/data/hotels.json";
import restaurantsData from "@/data/restaurants.json";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllPlaces, setShowAllPlaces] = useState(false);
  const [showAllHotels, setShowAllHotels] = useState(false);
  const [showAllRestaurants, setShowAllRestaurants] = useState(false);

  const filteredPlaces = nashikData.filter((place) =>
    place.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <ProfileHeader />
      <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <section className="px-4 mt-8">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-foreground">Places to travel</h3>
            {filteredPlaces.length > 3 && (
                <Button variant="link" onClick={() => setShowAllPlaces(!showAllPlaces)}>
                    {showAllPlaces ? 'Show Less' : 'Show All'}
                </Button>
            )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(showAllPlaces ? filteredPlaces : filteredPlaces.slice(0, 3)).map((place) => (
            <DestinationCard
              key={place.id}
              id={place.id}
              name={place.name}
              location={place.location}
              rating={place.rating}
              image={place.image}
              distance={place.distance}
            />
          ))}
        </div>
      </section>

      <section className="px-4 mt-8">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-foreground">Nearby hotels</h3>
            {hotelsData.length > 3 && (
                <Button variant="link" onClick={() => setShowAllHotels(!showAllHotels)}>
                    {showAllHotels ? 'Show Less' : 'Show All'}
                </Button>
            )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(showAllHotels ? hotelsData : hotelsData.slice(0, 3)).map((hotel) => (
            <DestinationCard
              key={hotel.id}
              id={hotel.id}
              name={hotel.name}
              location={hotel.location}
              rating={hotel.rating}
              image={hotel.image}
              distance={hotel.distance}
            />
          ))}
        </div>
      </section>

      <section className="px-4 mt-8">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-foreground">Nearby restaurants</h3>
            {restaurantsData.length > 3 && (
                <Button variant="link" onClick={() => setShowAllRestaurants(!showAllRestaurants)}>
                    {showAllRestaurants ? 'Show Less' : 'Show All'}
                </Button>
            )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(showAllRestaurants ? restaurantsData : restaurantsData.slice(0, 3)).map((restaurant) => (
            <DestinationCard
              key={restaurant.id}
              id={restaurant.id}
              name={restaurant.name}
              location={restaurant.location}
              rating={restaurant.rating}
              image={restaurant.image}
              distance={restaurant.distance}
            />
          ))}
        </div>
      </section>
      
      <BottomNavigation />
    </div>
  );
};

export default Index;
