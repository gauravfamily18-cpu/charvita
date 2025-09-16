import { useState } from 'react';
import { ArrowLeft, WifiOff, Trash2, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const initialDownloads = [
  { id: 1, title: "New York City Guide", size: "128 MB", type: "Guide" },
  { id: 2, title: "Manhattan Offline Map", size: "75 MB", type: "Map" },
  { id: 3, title: "Brooklyn Food Tour", size: "42 MB", type: "Tour" },
];

export function OfflineDownloadsSettings() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [downloads, setDownloads] = useState(initialDownloads);
  const [isChecking, setIsChecking] = useState(false);

  const totalSize = downloads.reduce((acc, file) => acc + parseFloat(file.size), 0);
  const totalSpace = 1024; // 1GB total space for example

  const handleDelete = (id) => {
    setDownloads(downloads.filter(d => d.id !== id));
    toast({ description: "Download removed." });
  };

  const handleCheckForUpdates = () => {
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      toast({ description: "All downloads are up-to-date." });
    }, 2000);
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
            <h1 className="text-xl font-bold">Offline Downloads</h1>
            <p className="text-white/90 text-sm">Manage your downloaded guides & maps</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Storage Usage</CardTitle>
            <CardDescription>You have used {totalSize.toFixed(0)} MB of {totalSpace} MB.</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={(totalSize / totalSpace) * 100} className="w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Downloaded Content</CardTitle>
            <CardDescription>{downloads.length} items downloaded.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {downloads.map(item => (
                <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.size} - {item.type}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-5 w-5 text-destructive" />
                  </Button>
                </div>
              ))}
              {downloads.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <WifiOff className="h-12 w-12 mx-auto mb-2" />
                  <p>No downloads yet.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Button onClick={handleCheckForUpdates} disabled={isChecking} className="w-full">
          {isChecking ? (
            <><RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Checking...</>
          ) : (
            "Check for Updates"
          )}
        </Button>
      </div>
    </div>
  );
}