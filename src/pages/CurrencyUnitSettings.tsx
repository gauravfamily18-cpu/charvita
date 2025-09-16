import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

export function CurrencyUnitSettings() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currency, setCurrency] = useState('INR');
  const [units, setUnits] = useState('metric');

  const handleSave = () => {
    // Here you would typically save these settings to local storage or a backend
    console.log('Settings saved:', { currency, units });
    toast({
      title: 'Preferences Saved',
      description: 'Your currency and unit preferences have been updated.',
      action: <Check className="h-5 w-5 text-green-500" />,
    });
    navigate('/settings');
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
            <h1 className="text-xl font-bold">Currency & Unit Preference</h1>
            <p className="text-white/90 text-sm">Choose your preferred display units</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Currency</CardTitle>
            <CardDescription>Select your preferred currency for all transactions and displays.</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={currency} onValueChange={setCurrency} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="INR" id="inr" />
                <Label htmlFor="inr">Indian Rupee (INR)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="USD" id="usd" />
                <Label htmlFor="usd">US Dollar (USD)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="EUR" id="eur" />
                <Label htmlFor="eur">Euro (EUR)</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Unit System</CardTitle>
            <CardDescription>Select your preferred system for measurements like distance and temperature.</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={units} onValueChange={setUnits} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="metric" id="metric" />
                <Label htmlFor="metric">Metric (kilometers, Celsius)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="imperial" id="imperial" />
                <Label htmlFor="imperial">Imperial (miles, Fahrenheit)</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        <Button onClick={handleSave} className="w-full">
          Save Preferences
        </Button>
      </div>
    </div>
  );
}