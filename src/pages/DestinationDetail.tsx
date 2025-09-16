import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import nashikData from '@/data/nashik.json';

export function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const destination = nashikData.find(d => d.id === parseInt(id || ''));

  if (!destination) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <h1 className="text-2xl font-bold">Destination not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="relative h-64">
        <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-end p-4">
          <div className="w-full">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="absolute top-4 left-4 text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-3xl font-bold text-white tracking-tight">{destination.name}</h1>
            <p className="text-lg text-white/90">{destination.location}</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <p className="text-muted-foreground">{destination.description}</p>
        {/* More details can be added here */}
      </div>
    </div>
  );
}