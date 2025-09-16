import { ArrowLeft, Download, Languages, QrCode } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

const emergencyPhrases = {
    'English': 'Help, I need medical assistance!',
    'Hindi': 'मदद, मुझे चिकित्सा सहायता चाहिए!',
    'Marathi': 'मदत, मला वैद्यकीय मदतीची गरज आहे!',
};

export function OfflineSafetyKit() {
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
            <h1 className="text-xl font-bold">Offline Safety Kit</h1>
            <p className="text-white/90 text-sm">Essential tools for when you're offline</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center"><Download className="mr-2"/> Offline Maps</CardTitle>
            <CardDescription>Access maps of key tourist zones without an internet connection.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => toast({ title: 'Offline Maps', description: 'This would open the offline map viewer.' })}>
              View Offline Maps
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center"><Languages className="mr-2"/> Emergency Phrases</CardTitle>
            <CardDescription>Auto-translated phrases for emergency situations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(emergencyPhrases).map(([lang, phrase]) => (
              <div key={lang} className="p-3 rounded-lg bg-muted/50">
                <p className="font-semibold text-sm">{lang}</p>
                <p>{phrase}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center"><QrCode className="mr-2"/> Emergency Info QR Code</CardTitle>
                <CardDescription>This QR code contains your ID and emergency contact information, scannable by authorities even without internet.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                <img src="/src/assets/qr.png" alt="Emergency Info QR Code" className="w-40 h-40" />
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
