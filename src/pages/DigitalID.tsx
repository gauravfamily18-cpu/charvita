import { ArrowLeft, User, ShieldCheck, QrCode } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const mockUser = {
  name: 'John Doe',
  nationality: 'American',
  passportId: '**** **** 1234',
  dob: '01-Jan-1990',
  digitalId: 'a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6',
};

export function DigitalID() {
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
            <h1 className="text-xl font-bold">Verified Digital Tourist ID</h1>
            <p className="text-white/90 text-sm">Blockchain-secured digital identification</p>
          </div>
        </div>
      </header>

      <div className="p-4 flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center"><User className="mr-2"/> {mockUser.name}</CardTitle>
            <CardDescription>{mockUser.nationality}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-white rounded-lg border">
                  <img src="/src/assets/qr.png" alt="Digital ID QR Code" className="w-48 h-48" />
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="font-semibold">Passport ID:</span><span>{mockUser.passportId}</span></div>
              <div className="flex justify-between"><span className="font-semibold">Date of Birth:</span><span>{mockUser.dob}</span></div>
            </div>
            <div className="p-3 rounded-lg bg-green-100/50 border border-green-200 text-green-800 flex items-center">
              <ShieldCheck className="h-5 w-5 mr-2"/>
              <p className='text-sm'>This ID is verified and secured on the blockchain.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
