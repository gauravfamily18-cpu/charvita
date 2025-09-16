import { ArrowLeft, Map, Shield, Sun, Moon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function SafetyScore() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-primary p-4 text-white">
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
            <h1 className="text-xl font-bold">Real-Time Safety Score</h1>
            <p className="text-white/90 text-sm">AI-powered safety analysis of areas</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Map className="mr-2 h-6 w-6 text-primary" />
              Safety Map
            </CardTitle>
            <CardDescription>
              Live safety ratings of areas based on crime data, time of day, and crowd density.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-96 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
              <img src="/src/assets/map.png" alt="Map of Nashik with safety zones" className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 bg-white/80 p-2 rounded-lg text-sm">
                <h3 className="font-bold mb-2">Legend</h3>
                <div className="flex items-center mb-1"><div className="w-4 h-4 rounded-full bg-green-500/50 border border-green-700 mr-2"></div> Safe Zone</div>
                <div className="flex items-center mb-1"><div className="w-4 h-4 rounded-full bg-yellow-500/50 border border-yellow-700 mr-2"></div> Moderate Risk</div>
                <div className="flex items-center"><div className="w-4 h-4 rounded-full bg-red-500/50 border border-red-700 mr-2"></div> High Risk</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Current Area: Godavari Ghat</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-around items-center text-center">
            <div>
                <p className="text-sm text-muted-foreground">Safety Score</p>
                <p className="text-2xl font-bold text-green-600">8.5/10</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Time of Day</p>
                <p className="text-lg font-semibold flex items-center"><Sun className="mr-1"/> Daytime</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Crowd Density</p>
                <p className="text-lg font-semibold">Medium</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
