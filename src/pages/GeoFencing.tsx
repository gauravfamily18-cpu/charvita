import { ArrowLeft, MapPin, Share2, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { Switch } from "@/components/ui/switch";

export function GeoFencing() {
  const navigate = useNavigate();
  const { toast } = useToast();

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
            <h1 className="text-xl font-bold">Virtual Travel Companion</h1>
            <p className="text-white/90 text-sm">Geo-fencing & live route sharing</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Live Location</CardTitle>
            <CardDescription>Your current position is monitored for safety.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-80 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                <img src="/src/assets/map.png" alt="Map with live location" className="w-full h-full object-cover" />
                <MapPin className="absolute text-primary h-10 w-10" style={{ transform: 'translate(-50%, -50%)', top: '50%', left: '50%' }}/>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-100/50 border-orange-200">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center"><ShieldAlert className="mr-2 h-6 w-6 text-orange-600"/> Geo-Fencing Alerts</CardTitle>
            <Switch checked={true} />
          </CardHeader>
          <CardContent>
            <p className="text-orange-800">You will be alerted if you enter an area with a low safety score.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Virtual Companion Mode</CardTitle>
            <CardDescription>Share your live route with family or friends.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button size="lg" onClick={() => toast({ title: 'Live Route Shared', description: 'A link to your live route has been sent to your trusted contacts.' })}>
              <Share2 className="mr-2 h-5 w-5" />
              Share Live Route
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
