import { useState } from 'react';
import { ArrowLeft, MapPin, Camera, Mic, Trash2, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const initialPermissions = {
  location: true,
  camera: false,
  mic: true,
};

export function DataPrivacySettings() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [permissions, setPermissions] = useState(initialPermissions);

  const handlePermissionChange = (permission) => {
    setPermissions(prev => ({ ...prev, [permission]: !prev[permission] }));
    toast({ description: `Permission for ${permission} has been updated.` });
  };

  const handleClearCache = () => {
    toast({ description: "Application cache has been cleared." });
  };
  
  const handleDeleteAccount = () => {
    console.log("Account deletion initiated");
    // This would typically involve more steps, like confirmation and backend calls
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-primary p-4 text-white">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/settings')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Data & Privacy</h1>
            <p className="text-white/90 text-sm">Manage your data and privacy settings</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>App Permissions</CardTitle>
            <CardDescription>Control what the app can access on your device.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5"/>
                <span>Location Access</span>
              </div>
              <Switch checked={permissions.location} onCheckedChange={() => handlePermissionChange('location')} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Camera className="h-5 w-5"/>
                <span>Camera Access</span>
              </div>
              <Switch checked={permissions.camera} onCheckedChange={() => handlePermissionChange('camera')} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Mic className="h-5 w-5"/>
                <span>Microphone Access</span>
              </div>
              <Switch checked={permissions.mic} onCheckedChange={() => handlePermissionChange('mic')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
             <Button onClick={handleClearCache} variant="outline" className="w-full justify-start">
                <Trash2 className="mr-2 h-4 w-4"/> Clear App Cache
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full justify-start">
                    <ShieldAlert className="mr-2 h-4 w-4"/> Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}