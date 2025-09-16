import { useEffect, useState } from 'react';
import { ArrowLeft, User, Mail, Globe, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

export default function UserInfo() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nationality, setNationality] = useState('');
  const [bio, setBio] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('/api/users/1'); // Assuming user ID is 1
        const data = await response.json();
        setUser(data);
        setName(data.name);
        setEmail(data.email);
        setNationality(data.nationality);
        setBio(data.bio);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to load user data." });
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [toast]);

  const handleSave = async () => {
    try {
      const response = await fetch('/api/users/1', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...user, name, email, nationality, bio }),
      });
      if (response.ok) {
        toast({ title: "Success", description: "Profile updated successfully." });
        navigate('/profile');
      } else {
        throw new Error('Failed to save user data');
      }
    } catch (error) {
      console.error("Failed to save user data:", error);
      toast({ variant: "destructive", title: "Error", description: "Failed to save user data." });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <div>Failed to load user data.</div>;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-gradient-primary p-4 text-white">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/profile')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Edit User Info</h1>
            <p className="text-white/90 text-sm">Update your personal details</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardHeader className="flex-row items-center space-x-4">
            <Avatar className="h-20 w-20 border-2 border-primary/30">
              <AvatarImage src={user.profilePicture} alt={user.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-2xl">
                {name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <Button variant="outline">Change Picture</Button>
          </CardHeader>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Full Name" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="text-base"
              />
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <Input 
                type="email" 
                placeholder="Email Address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="text-base"
              />
            </div>
            <div className="flex items-center space-x-3">
              <Globe className="h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Nationality" 
                value={nationality} 
                onChange={(e) => setNationality(e.target.value)} 
                className="text-base"
              />
            </div>
            <div className="flex items-start space-x-3">
              <Briefcase className="h-5 w-5 text-muted-foreground mt-2" />
              <Textarea 
                placeholder="Bio" 
                value={bio} 
                onChange={(e) => setBio(e.target.value)} 
                className="text-base"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end space-x-3">
          <Button variant="outline" onClick={() => navigate('/profile')}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
