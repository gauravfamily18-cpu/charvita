import { useState } from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import nashikData from '@/data/nashik.json';

// Categorize data from nashik.json
const categorizedTours = nashikData.map(place => {
  let category = 'Adventure'; // Default category
  if (place.name.toLowerCase().includes('temple') || place.name.toLowerCase().includes('caves')) {
    category = 'History';
  } else if (place.name.toLowerCase().includes('vineyard') || place.name.toLowerCase().includes('winery')) {
    category = 'Food';
  } else if (place.name.toLowerCase().includes('dam') || place.name.toLowerCase().includes('fort')) {
    category = 'Nature';
  }
  return {
    ...place,
    category,
    tags: [category, `${place.rating} Stars`], // Add tags for filtering
    title: place.name,
    description: place.location,
  };
});

const TourCard = ({ tour }) => {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
      <div className="relative">
        <img src={tour.image} alt={tour.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute top-2 right-2 flex items-center bg-background/80 backdrop-blur-sm p-1 px-2 rounded-full text-sm">
          <Star className="h-4 w-4 text-primary mr-1" />
          <span className="font-semibold">{tour.rating}</span>
        </div>
      </div>
      <CardHeader>
        <CardTitle>{tour.title}</CardTitle>
        <CardDescription>{tour.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-between items-center">
        <div className="flex gap-2 flex-wrap">
          {tour.tags.map(tag => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate(`/destination/${tour.id}`)}>Details</Button>
      </CardContent>
    </Card>
  );
};

export function TourRecommendations() {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const filters = ["All", "History", "Food", "Adventure", "Nature"];

  const filteredTours = filter === 'All' 
    ? categorizedTours 
    : categorizedTours.filter(tour => tour.category.includes(filter));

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
            <h1 className="text-xl font-bold">Tour Recommendations</h1>
            <p className="text-white/90 text-sm">AI-powered suggestions for you</p>
          </div>
        </div>
      </header>

      <div className="p-4">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {filters.map(f => (
            <Button 
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              onClick={() => setFilter(f)}
              className="rounded-full shrink-0"
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {(showAll ? filteredTours : filteredTours.slice(0, 5)).map(tour => (
          <TourCard key={tour.id} tour={tour} />
        ))}
        {filteredTours.length > 5 && (
          <div className="text-center mt-4">
            <Button variant="link" onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show Less' : 'Show All'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
