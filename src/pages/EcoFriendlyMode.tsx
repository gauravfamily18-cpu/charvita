import { ArrowLeft, Leaf, Hotel, Bike, Sprout, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const ecoTips = [
    "Carry a reusable water bottle.",
    "Use public transport or cycle.",
    "Respect local culture and traditions.",
    "Dispose of waste responsibly.",
    "Support local businesses.",
];

const greenStays = [
    { name: 'Green Valley Resort', description: 'Certified eco-friendly resort with solar power and rainwater harvesting.', image: '/src/assets/destination-1.jpg' },
    { name: 'Nature\'s Lap Homestay', description: 'A homestay promoting sustainable living and organic farming.', image: '/src/assets/destination-2.jpg' },
];

const sustainableActivities = [
    { name: 'Nashik Heritage Cycle Tour', description: "Explore the city's history on two wheels with our guided cycle tours.", icon: Bike },
    { name: 'Organic Farm Visit', description: 'Learn about sustainable agriculture and taste fresh organic produce.', icon: Sprout },
];

export function EcoFriendlyMode() {
    const navigate = useNavigate();
    const { toast } = useToast();

    return (
        <div className="min-h-screen bg-green-50/50">
            <header className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-white">
                <div className="flex items-center space-x-3">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/options')} className="text-white hover:bg-white/20">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div>
                        <h1 className="text-xl font-bold">Eco-Friendly Mode</h1>
                        <p className="text-white/90 text-sm">Travel sustainably and responsibly</p>
                    </div>
                </div>
            </header>

            <div className="p-4 space-y-4">
                <Card className="bg-green-100/50 border-green-200">
                    <CardHeader className="flex-row items-center justify-between">
                        <CardTitle className="flex items-center"><Leaf className="mr-2 h-6 w-6 text-green-600"/> Eco-Mode Activated</CardTitle>
                        <Switch checked={true} disabled />
                    </CardHeader>
                    <CardContent>
                        <p className="text-green-800">You are now in Eco-Friendly mode. The app will prioritize sustainable options for you.</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Top Eco-Tips</CardTitle></CardHeader>
                    <CardContent className="space-y-2">
                        {ecoTips.map((tip, i) => (
                            <div key={i} className="flex items-center">
                                <Leaf className="h-4 w-4 mr-2 text-green-500"/>
                                <span className="text-muted-foreground">{tip}</span>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle className="flex items-center"><Hotel className="mr-2"/> Green Stays</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        {greenStays.map(stay => (
                            <div key={stay.name} className="flex items-center space-x-4">
                                <img src={stay.image} alt={stay.name} className="w-24 h-24 rounded-lg object-cover"/>
                                <div className="flex-1">
                                    <h3 className="font-semibold">{stay.name}</h3>
                                    <p className="text-sm text-muted-foreground">{stay.description}</p>
                                </div>
                                <Button variant="outline" size="sm" onClick={() => toast({ title: stay.name, description: "Details about this green stay would be shown here." })}><Info className='h-4 w-4 mr-2'/> More</Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader><CardTitle>Sustainable Activities</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                        {sustainableActivities.map(activity => (
                            <div key={activity.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                <div className="flex items-center">
                                    <activity.icon className="h-6 w-6 mr-3 text-primary"/>
                                    <div>
                                        <h3 className="font-semibold">{activity.name}</h3>
                                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" onClick={() => toast({ title: activity.name, description: "More details about this sustainable activity would be shown here." })}>Explore</Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
