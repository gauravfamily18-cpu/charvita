import { MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

export function LocationHeader() {
  const [location, setLocation] = useState('');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            const city = data.address.city || data.address.town || data.address.village;
            const country = data.address.country;
            setLocation(`${city}, ${country}`);
          } catch (error) {
            console.error('Error fetching location:', error);
            setLocation('Unknown location');
          }
        },
        (error) => {
          console.error('Error getting geolocation:', error);
          setLocation('Location not available');
        }
      );
    } else {
      setLocation('Geolocation not supported');
    }
  }, []);

  return (
    <div className="flex items-center gap-1 text-xs text-white/90">
      <MapPin className="h-3 w-3" />
      <span>{location}</span>
    </div>
  );
}
