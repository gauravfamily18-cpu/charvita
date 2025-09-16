import { useState } from 'react';
import { ArrowLeft, Shield, Sun, Cloud, CloudRain, Users, AlertTriangle, RefreshCw, Wind, Droplet, Sunrise, Sunset, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

const mockWeatherData = {
  current: { 
    temp: 28, 
    condition: 'Sunny', 
    icon: Sun, 
    feelsLike: 30, 
    wind: 15, 
    humidity: 60, 
    uvIndex: 'High', 
    sunrise: '6:00 AM', 
    sunset: '6:30 PM' 
  },
  hourly: [
    { time: '12 PM', temp: 29, icon: Sun },
    { time: '1 PM', temp: 30, icon: Sun },
    { time: '2 PM', temp: 30, icon: Sun },
    { time: '3 PM', temp: 29, icon: Cloud },
    { time: '4 PM', temp: 28, icon: Cloud },
    { time: '5 PM', temp: 27, icon: CloudRain },
  ],
  forecast: [
    { day: 'Mon', temp: 29, condition: 'Sunny', icon: Sun },
    { day: 'Tue', temp: 27, condition: 'Cloudy', icon: Cloud },
    { day: 'Wed', temp: 25, condition: 'Rainy', icon: CloudRain },
  ],
};

const mockSafetyAlerts = [
  { id: 1, title: 'High Crowd Alert at Godavari Ghat', severity: 'High', details: 'Expect large crowds due to an ongoing festival. Consider visiting at off-peak hours.' },
  { id: 2, title: 'Road Closure near Sula Vineyards', severity: 'Medium', details: 'A temporary road closure is in effect for a local event. Please follow detour signs.' },
];

const mockCrowdLevels = [
  { location: 'Trimbakeshwar Temple', level: 'High', icon: Users },
  { location: 'Sula Vineyards', level: 'Medium', icon: Users },
  { location: 'Pandavleni Caves', level: 'Low', icon: Users },
];


export function SafetyAlerts() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    toast({ title: "Refreshing Data...", description: "Fetching the latest alerts and updates." });
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-primary p-4 text-white flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/options')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Safety & Weather</h1>
            <p className="text-white/90 text-sm">Real-time alerts and updates</p>
          </div>
        </div>
        <Button variant="outline" size="icon" onClick={handleRefresh} className={`bg-transparent text-white hover:bg-white/20 ${refreshing ? 'animate-spin' : ''}`}>
            <RefreshCw className="h-5 w-5"/>
        </Button>
      </header>

      <div className="p-4 space-y-4">
        {/* Weather Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center"><mockWeatherData.current.icon className="mr-2 h-6 w-6 text-yellow-400"/> Current Weather</CardTitle>
            <CardDescription>Nashik, Maharashtra</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
                <div className="text-5xl font-bold">{mockWeatherData.current.temp}°C</div>
                <div className="text-lg">{mockWeatherData.current.condition}</div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 border-t pt-4">
                <div className="flex items-center"><Wind className="mr-2 h-5 w-5 text-muted-foreground"/>Wind: {mockWeatherData.current.wind} km/h</div>
                <div className="flex items-center"><Droplet className="mr-2 h-5 w-5 text-muted-foreground"/>Humidity: {mockWeatherData.current.humidity}%</div>
                <div className="flex items-center"><Eye className="mr-2 h-5 w-5 text-muted-foreground"/>UV Index: {mockWeatherData.current.uvIndex}</div>
                <div className="flex items-center"><Sunrise className="mr-2 h-5 w-5 text-muted-foreground"/>Sunrise: {mockWeatherData.current.sunrise}</div>
                <div className="flex items-center"><Sunset className="mr-2 h-5 w-5 text-muted-foreground"/>Sunset: {mockWeatherData.current.sunset}</div>
            </div>
          </CardContent>
        </Card>

        {/* Hourly Forecast Card */}
        <Card>
            <CardHeader>
                <CardTitle>Hourly Forecast</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-around overflow-x-auto">
                {mockWeatherData.hourly.map(hour => (
                    <div key={hour.time} className="flex flex-col items-center space-y-1 p-2">
                        <span className="text-sm font-medium">{hour.time}</span>
                        <hour.icon className="h-6 w-6 text-muted-foreground"/>
                        <span className="text-sm">{hour.temp}°C</span>
                    </div>
                ))}
            </CardContent>
        </Card>

        {/* Safety Alerts Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center"><AlertTriangle className="mr-2 h-6 w-6 text-destructive"/> Safety Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockSafetyAlerts.map(alert => (
              <div key={alert.id} className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex justify-between items-center">
                <div>
                    <p className='font-semibold text-destructive-foreground'>{alert.title}</p>
                    <p className='text-sm text-destructive-foreground/80'>Severity: {alert.severity}</p>
                </div>
                <Button variant="destructive" size="sm" onClick={() => toast({ title: alert.title, description: alert.details })}>Details</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Crowd Levels Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center"><Users className="mr-2 h-6 w-6 text-primary"/> Crowd Levels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {mockCrowdLevels.map(loc => (
              <div key={loc.location} className="flex justify-between items-center">
                <span className="font-medium">{loc.location}</span>
                <div className={`px-2 py-1 text-sm rounded-full ${loc.level === 'High' ? 'bg-red-500/20 text-red-700' : loc.level === 'Medium' ? 'bg-yellow-500/20 text-yellow-700' : 'bg-green-500/20 text-green-700'}`}>
                  {loc.level}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
