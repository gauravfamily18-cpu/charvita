import { useEffect, useState } from 'react';
import { Sun, Cloud, CloudRain, Snowflake } from 'lucide-react';
import { BottomNavigation } from '@/components/BottomNavigation';

const API_KEY = '06ab23670582bc21a218c8051a26b817';
const NASHIK_LAT = 19.9975;
const NASHIK_LON = 73.7898;

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const weatherResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${NASHIK_LAT}&lon=${NASHIK_LON}&appid=${API_KEY}&units=metric`
        );
        if (!weatherResponse.ok) {
          throw new Error('Weather data not available');
        }
        const weatherData = await weatherResponse.json();
        setWeather(weatherData);

        const forecastResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${NASHIK_LAT}&lon=${NASHIK_LON}&appid=${API_KEY}&units=metric`
        );
        if (!forecastResponse.ok) {
          throw new Error('Forecast data not available');
        }
        const forecastData = await forecastResponse.json();
        setForecast(forecastData);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, []);

  const getWeatherIcon = (description, size = "h-12 w-12") => {
    const iconProps = { className: `${size} text-yellow-400` };
    switch (description) {
      case 'Clear':
        return <Sun {...iconProps} />;
      case 'Clouds':
        return <Cloud {...iconProps} className={`${size} text-gray-400`} />;
      case 'Rain':
        return <CloudRain {...iconProps} className={`${size} text-blue-400`} />;
      case 'Snow':
        return <Snowflake {...iconProps} className={`${size} text-blue-200`} />;
      default:
        return <Sun {...iconProps} />;
    }
  };

  const dailyForecast = forecast ? Object.values(forecast.list.reduce((acc, item) => {
    const date = item.dt_txt.split(' ')[0];
    if (!acc[date]) {
      acc[date] = {
        temps: [],
        weather: item.weather[0],
        dt: item.dt,
      };
    }
    acc[date].temps.push(item.main.temp);
    return acc;
  }, {})).map(day => ({
    ...day,
    temp: {
      max: Math.round(Math.max(...day.temps)),
      min: Math.round(Math.min(...day.temps)),
    }
  })).slice(0, 7) : [];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Current Weather</h1>
        {loading && <p className="text-center">Loading weather data...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        {weather && (
          <>
            <div className="bg-card p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold">{weather.name}</h2>
                  <p className="text-muted-foreground">{new Date().toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
                  <p className="text-muted-foreground">{weather.weather[0].main}</p>
                </div>
              </div>
              <div className="flex items-center justify-center mb-6">
                {getWeatherIcon(weather.weather[0].main)}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground">Feels Like</p>
                  <p className="text-xl font-bold">{Math.round(weather.main.feels_like)}°C</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground">Humidity</p>
                  <p className="text-xl font-bold">{weather.main.humidity}%</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground">Pressure</p>
                  <p className="text-xl font-bold">{weather.main.pressure} hPa</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-muted-foreground">Wind Speed</p>
                  <p className="text-xl font-bold">{weather.wind.speed} m/s</p>
                </div>
                <div className="bg-muted p-4 rounded-lg col-span-2 sm:col-span-1">
                  <p className="text-muted-foreground">Visibility</p>
                  <p className="text-xl font-bold">{weather.visibility / 1000} km</p>
                </div>
              </div>
            </div>

            {dailyForecast.length > 0 && (
              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 text-center">7-Day Forecast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                  {dailyForecast.map((day, index) => (
                    <div key={index} className="bg-muted p-4 rounded-lg flex flex-col items-center text-center">
                      <p className="font-bold">
                        {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <div className="my-2">
                        {getWeatherIcon(day.weather.main, "h-8 w-8")}
                      </div>
                      <p className="text-sm capitalize text-muted-foreground">{day.weather.description}</p>
                      <p className="text-lg font-bold mt-2">
                        {day.temp.max}°/{day.temp.min}°
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <BottomNavigation />
    </div>
  );
};

export default Weather;
