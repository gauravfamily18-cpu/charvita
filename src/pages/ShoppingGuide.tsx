import { useState } from 'react';
import { ArrowLeft, ShoppingBag, MapPin, Tag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { Badge } from "@/components/ui/badge";

const shoppingCategories = ['All', 'Wine', 'Handicrafts', 'Jewelry', 'Apparel'];

const shoppingData = [
  {
    id: 1,
    name: 'Sula Vineyards Shop',
    category: 'Wine',
    description: 'Wide selection of locally produced wines, perfect for souvenirs.',
    location: 'Sula Vineyards, Nashik',
    image: '/src/assets/destination-2.jpg',
  },
  {
    id: 2,
    name: 'Nashik City Centre Mall',
    category: 'Apparel',
    description: 'A modern mall with a variety of international and domestic brands.',
    location: 'Untwadi Road, Nashik',
    image: '/src/assets/destination-1.jpg',
  },
  {
    id: 3,
    name: 'Tibetan Market',
    category: 'Apparel',
    description: 'Famous for its winter wear, jackets, and trendy clothes at bargain prices.',
    location: 'Main Road, Nashik',
    image: '/src/assets/hero-destination.jpg',
  },
  {
    id: 4,
    name: 'Saraf Bazaar',
    category: 'Jewelry',
    description: 'The jewelry heart of Nashik, known for traditional gold and silver ornaments.',
    location: 'Saraf Bazaar, Nashik',
    image: '/src/assets/destination-1.jpg',
  },
];


const ShopCard = ({ shop }) => {
    const { toast } = useToast();
    return (
        <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
            <img src={shop.image} alt={shop.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
            <CardHeader>
                <div className='flex justify-between items-start'>
                    <CardTitle>{shop.name}</CardTitle>
                    <Badge variant="secondary">{shop.category}</Badge>
                </div>
                <CardDescription className="flex items-center pt-1"><MapPin className="h-4 w-4 mr-1"/>{shop.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground w-3/4">{shop.description}</p>
                <Button variant="outline" size="sm" onClick={() => toast({ title: 'View on Map', description: `Showing ${shop.name} on the map.` })}>
                    <MapPin className="h-4 w-4 mr-2"/> View Map
                </Button>
            </CardContent>
        </Card>
    );
};

export function ShoppingGuide() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const filteredShops = filter === 'All' 
    ? shoppingData 
    : shoppingData.filter(shop => shop.category === filter);

  return (
    <div className="min-h-screen bg-background pb-10">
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
            <h1 className="text-xl font-bold">Shopping Guide</h1>
            <p className="text-white/90 text-sm">Find the best local products & souvenirs</p>
          </div>
        </div>
      </header>

      <div className="p-4">
        <div className="flex space-x-2 overflow-x-auto pb-4">
            <Tag className="h-5 w-5 mr-2 text-muted-foreground self-center"/>
          {shoppingCategories.map(f => (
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

      <div className="p-4 grid gap-4 sm:grid-cols-1 md:grid-cols-2">
        {filteredShops.map(shop => (
            <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>
    </div>
  );
}
