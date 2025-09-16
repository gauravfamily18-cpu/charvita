import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const languageData = {
  languages: [
    { code: "en-US", name: "English (US)" },
    { code: "en-GB", name: "English (UK)" },
    { code: "hi-IN", name: "Hindi" },
    { code: "mr-IN", name: "Marathi" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
  ],
  voices: [
    { id: "en-US-Male", name: "English (US, Male)" },
    { id: "en-US-Female", name: "English (US, Female)" },
    { id: "en-GB-Female", name: "English (UK, Female)" },
    { id: "hi-IN-Female", name: "Hindi (Female)" },
    { id: "mr-IN-Male", name: "Marathi (Male)" },
  ],
};

export function LanguageVoiceSettings() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [language, setLanguage] = useState('en-US');
  const [voice, setVoice] = useState('en-US-Male');
  const [narrationSpeed, setNarrationSpeed] = useState([1]);

  const handleSave = () => {
    console.log('Settings saved:', { language, voice, narrationSpeed: narrationSpeed[0] });
    toast({
      title: 'Preferences Saved',
      description: 'Your language and voice preferences have been updated.',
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
            <h1 className="text-xl font-bold">Language & Voice</h1>
            <p className="text-white/90 text-sm">Choose your language, voice, and speed</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>App Language</CardTitle>
            <CardDescription>Select the language for the user interface.</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger>
                <SelectValue placeholder="Select a language" />
              </SelectTrigger>
              <SelectContent>
                {languageData.languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Voice Type</CardTitle>
            <CardDescription>Choose the voice for narration and read-aloud features.</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={voice} onValueChange={setVoice} className="space-y-2">
              {languageData.voices.map((v) => (
                <div key={v.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={v.id} id={v.id} />
                  <Label htmlFor={v.id}>{v.name}</Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Narration Speed</CardTitle>
            <CardDescription>Adjust the speed of the voice narration.</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Slower</span>
              <span>Normal</span>
              <span>Faster</span>
            </div>
            <Slider
              min={0.5}
              max={1.5}
              step={0.25}
              value={narrationSpeed}
              onValueChange={setNarrationSpeed}
            />
             <div className="text-center text-sm font-medium mt-2">{narrationSpeed[0].toFixed(2)}x</div>
          </CardContent>
        </Card>

        <Button onClick={handleSave} className="w-full">
          Save Preferences
        </Button>
      </div>
    </div>
  );
}