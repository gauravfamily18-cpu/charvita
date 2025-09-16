import { useState } from 'react';
import { ArrowLeft, Languages, ArrowRightLeft, Volume2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from "@/components/ui/use-toast";


export function LanguageTranslator() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'Hindi' },
    { value: 'mr', label: 'Marathi' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
  ];

  const handleTranslate = () => {
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }
    // Mock translation logic
    const sourceLabel = languages.find(l => l.value === sourceLang)?.label;
    const targetLabel = languages.find(l => l.value === targetLang)?.label;
    setOutputText(`Mock translation from ${sourceLabel} to ${targetLabel}: "${inputText}"`);
  };

  const handleSwitchLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText.startsWith('Mock translation') ? inputText : outputText); // Keep original text if it was translated
    setOutputText(inputText);
  };
  
  const handleSpeak = (text) => {
    if (!text) return;
    toast({
      title: "Speak Functionality",
      description: "This would read the text aloud in a real app.",
    });
  };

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
            <h1 className="text-xl font-bold">Language Translator</h1>
            <p className="text-white/90 text-sm">Offline text & voice translation</p>
          </div>
        </div>
      </header>

      <div className="p-4 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="flex items-center"><Languages className="mr-2 h-5 w-5"/>Translate</CardTitle>
            <CardDescription>Select languages and enter text to translate.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between space-x-2">
                <Select value={sourceLang} onValueChange={setSourceLang}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Source Language" />
                    </SelectTrigger>
                    <SelectContent>
                        {languages.map(lang => <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>)}
                    </SelectContent>
                </Select>
                <Button variant="ghost" size="icon" onClick={handleSwitchLanguages}>
                    <ArrowRightLeft className="h-5 w-5"/>
                </Button>
                <Select value={targetLang} onValueChange={setTargetLang}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Target Language" />
                    </SelectTrigger>
                    <SelectContent>
                        {languages.map(lang => <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            
            <div className='relative'>
              <Textarea
                placeholder="Enter text to translate..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="h-32"
              />
              <Button variant="ghost" size="icon" className="absolute bottom-2 right-2" onClick={() => handleSpeak(inputText)}>
                <Volume2 className="h-5 w-5"/>
              </Button>
            </div>
            
            <Button onClick={handleTranslate} className="w-full">Translate</Button>
            
            <div className='relative'>
              <Textarea
                placeholder="Translation"
                value={outputText}
                readOnly
                className="h-32 bg-muted/50"
              />
              <Button variant="ghost" size="icon" className="absolute bottom-2 right-2" onClick={() => handleSpeak(outputText)}>
                <Volume2 className="h-5 w-5"/>
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
