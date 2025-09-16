import { ArrowLeft, Calendar, MapPin, Ticket } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const localEvents = [
  {
    id: 1,
    title: 'SulaFest 2024',
    category: 'Music Festival',
    date: 'Feb 3-5, 2024',
    location: 'Sula Vineyards, Nashik',
    description: 'Annual music and wine festival featuring international artists, gourmet food, and a vibrant bazaar.',
    image: '/src/assets/destination-2.jpg',
  },
  {
    id: 2,
    title: 'Kumbh Mela',
    category: 'Cultural',
    date: 'April 1-30, 2024',
    location: 'Godavari Ghat, Nashik',
    description: 'A major pilgrimage and festival in Hinduism, celebrated once every 12 years at one of four holy places.',
    image: '/src/assets/destination-1.jpg',
  },
  {
    id: 3,
    title: 'Nashik International Film Festival',
    category: 'Film Festival',
    date: 'Mar 15-18, 2024',
    location: 'Kalamandir, Nashik',
    description: 'A celebration of cinema, showcasing independent films from around the world.',
    image: '/src/assets/hero-destination.jpg',
  },
];

const EventCard = ({ event }) => {
  const { toast } = useToast();

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
      <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="w-3/4">{event.title}</CardTitle>
          <Badge variant="outline" className="shrink-0">{event.category}</Badge>
        </div>
        <CardDescription className="flex flex-col space-y-1 pt-2">
          <div className="flex items-center"><Calendar className="h-4 w-4 mr-2" />{event.date}</div>
          <div className="flex items-center"><MapPin className="h-4 w-4 mr-2" />{event.location}</div>
        </CardDescription>
      </CardHeader>
      <CardContent className='flex justify-between items-center'>
        <p className="text-sm text-muted-foreground w-3/4">{event.description}</p>
        <Button onClick={() => toast({ title: 'Event Details', description: 'This would navigate to the event details page.' })}>
          <Ticket className='mr-2 h-4 w-4' /> Get Tickets
        </Button>
      </CardContent>
    </Card>
  );
};

export function LocalEventUpdates() {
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
            <h1 className="text-xl font-bold">Local Event Updates</h1>
            <p className="text-white/90 text-sm">Festivals, exhibitions, and programs</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {localEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
