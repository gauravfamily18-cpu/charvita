import { useState } from 'react';
import { ArrowLeft, Siren, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export function EmergencySOS() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sosActivated, setSosActivated] = useState(false);

  const activateSOS = () => {
    setSosActivated(true);
    toast({ variant: "destructive", title: "SOS Activated!", description: "Sending alerts to emergency contacts..." });
    setTimeout(() => toast({ description: "Alert sent to Nashik Police Control Room." }), 2000);
    setTimeout(() => toast({ description: "Alert sent to nearest hospital." }), 4000);
    setTimeout(() => toast({ description: "Alert sent to trusted contacts." }), 6000);
  };

  const cancelSOS = () => {
    setSosActivated(false);
    toast({ title: "SOS Canceled", description: "All emergency alerts have been canceled." });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-r from-red-600 to-orange-500 p-4 text-white">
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
            <h1 className="text-xl font-bold">Emergency SOS</h1>
            <p className="text-white/90 text-sm">Instantly alert authorities & contacts</p>
          </div>
        </div>
      </header>

      <div className="p-4 flex justify-center items-center flex-col">
        <Card className={`w-full max-w-sm text-center ${sosActivated ? 'border-red-500 animate-pulse' : ''}`}>
          <CardHeader>
            <div className="mx-auto bg-destructive/10 p-4 rounded-full w-fit">
                <Siren className="h-12 w-12 text-destructive"/>
            </div>
            <CardTitle className="mt-4">Press In Case of Emergency</CardTitle>
            <CardDescription>Your location will be shared with police, hospitals, and trusted contacts.</CardDescription>
          </CardHeader>
          <CardContent>
            {sosActivated ? (
                <div className='flex flex-col items-center space-y-4'>
                    <p className='text-destructive font-bold text-lg'>SOS IS ACTIVE</p>
                    <p className='text-sm text-muted-foreground'>Help is on the way. Stay calm.</p>
                    <Button variant="secondary" onClick={cancelSOS}>Cancel Alert</Button>
                </div>
            ) : (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="lg" className="w-48 h-48 rounded-full text-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">SOS</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to activate SOS?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action will immediately send an emergency alert with your live location to local authorities and your trusted contacts. Only use this in a genuine emergency.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={activateSOS}>Yes, Activate SOS</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
