import React, { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import { Search, MapPin, Phone, Star, Navigation as NavigationIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Hospital {
  id: number;
  name: string;
  specialty: string;
  address: string;
  phone: string;
  rating: number;
  distance: number;
  lat: number;
  lng: number;
}

// Sample hospital data from Nashik, Maharashtra, India
const sampleHospitals: Hospital[] = [
  {
    id: 1,
    name: "Wockhardt Hospital Nashik",
    specialty: "Multi-Specialty, Cardiac Care, Neurology",
    address: "Wani Estate, Mumbai Naka, Nashik, Maharashtra 422001",
    phone: "+91 253 6618618",
    rating: 4.5,
    distance: 2.1,
    lat: 19.9975,
    lng: 73.7898
  },
  {
    id: 2,
    name: "HCG Manavata Cancer Centre",
    specialty: "Oncology, Cancer Treatment, Radiation",
    address: "Near Golf Club, Mumbai Highway, Nashik, Maharashtra 422002",
    phone: "+91 253 6605050",
    rating: 4.7,
    distance: 3.2,
    lat: 20.0059,
    lng: 73.7749
  },
  {
    id: 3,
    name: "Ashoka Medicover Hospital",
    specialty: "General Medicine, Emergency Care, Surgery",
    address: "Police Colony, Near Hotel Express Inn, Nashik Road, Maharashtra 422101",
    phone: "+91 253 2310613",
    rating: 4.3,
    distance: 1.8,
    lat: 19.9615,
    lng: 73.7849
  },
  {
    id: 4,
    name: "Sahyadri Speciality Hospital",
    specialty: "Multi-Specialty, Cardiology, Orthopedics",
    address: "Mumbai Agra Highway, Beside Power House, Nashik, Maharashtra 422009",
    phone: "+91 253 2235100",
    rating: 4.6,
    distance: 2.8,
    lat: 20.0176,
    lng: 73.7749
  },
  {
    id: 5,
    name: "Apollo Clinic Nashik",
    specialty: "General Medicine, Diagnostic Services",
    address: "Rajiv Gandhi Bhavan, College Road, Nashik, Maharashtra 422005",
    phone: "+91 253 2506789",
    rating: 4.2,
    distance: 1.5,
    lat: 19.9975,
    lng: 73.7898
  },
  {
    id: 6,
    name: "Lotus Multi-Speciality Hospital",
    specialty: "Emergency Care, ICU, General Surgery",
    address: "Plot No. 8, CIDCO, Nashik Road, Maharashtra 422101",
    phone: "+91 253 2460460",
    rating: 4.4,
    distance: 3.5,
    lat: 19.9615,
    lng: 73.7849
  }
];

const NearestHospitalPage = () => {
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [hospitals, setHospitals] = useState<Hospital[]>(sampleHospitals);
  const [locationError, setLocationError] = useState<string>('');

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserPosition([latitude, longitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationError('Unable to get your location. Showing default area.');
          // Set default position (London)
          setUserPosition([51.505, -0.09]);
        }
      );
    } else {
      setLocationError('Geolocation is not supported by this browser.');
      setUserPosition([51.505, -0.09]);
    }
  }, []);

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const openInGoogleMaps = (hospital: Hospital) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.name + ' ' + hospital.address)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-poppins text-4xl md:text-5xl font-bold text-primary mb-4">
            Find Nearest Hospitals
          </h1>
          <p className="text-lg text-muted-foreground">
            Locate nearby hospitals with specializations and contact information
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search hospitals by name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Location Error Alert */}
        {locationError && (
          <Alert className="mb-6 max-w-2xl mx-auto">
            <NavigationIcon className="h-4 w-4" />
            <AlertDescription>{locationError}</AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card className="shadow-gentle border-0 overflow-hidden">
              <CardContent className="p-0">
                <div className="h-[500px] w-full bg-gradient-to-br from-primary-soft to-secondary-soft flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="font-poppins text-xl font-semibold text-primary mb-2">
                      Interactive Map
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Map integration coming soon! For now, use the hospital list to find locations.
                    </p>
                    {userPosition && (
                      <p className="text-sm text-secondary">
                        Your location: {userPosition[0].toFixed(4)}, {userPosition[1].toFixed(4)}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hospital List */}
          <div className="space-y-4">
            <h2 className="font-poppins text-xl font-semibold text-primary mb-4">
              Nearby Hospitals ({filteredHospitals.length})
            </h2>
            
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {filteredHospitals.map((hospital) => (
                <Card key={hospital.id} className="shadow-gentle border-0 hover:shadow-caring transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-poppins font-semibold text-primary">{hospital.name}</h3>
                      <span className="text-sm text-primary font-medium">{hospital.distance} km</span>
                    </div>
                    
                    <p className="text-sm text-secondary font-medium mb-2">{hospital.specialty}</p>
                    
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(hospital.rating)}
                      <span className="text-sm text-muted-foreground ml-1">({hospital.rating})</span>
                    </div>
                    
                    <div className="space-y-1 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        <span>{hospital.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        <span>{hospital.phone}</span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => openInGoogleMaps(hospital)}
                    >
                      Get Directions
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Information Section */}
        <section className="mt-16">
          <Card className="shadow-gentle border-0 bg-secondary-soft/30">
            <CardContent className="p-8 text-center">
              <h2 className="font-poppins text-2xl font-semibold text-primary mb-4">
                Emergency Information
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-destructive mb-2">Emergency Services</h3>
                  <p className="text-sm text-muted-foreground">Call 911 for immediate emergency assistance</p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Non-Emergency</h3>
                  <p className="text-sm text-muted-foreground">Call 311 for non-emergency health services</p>
                </div>
                <div>
                  <h3 className="font-semibold text-secondary mb-2">Poison Control</h3>
                  <p className="text-sm text-muted-foreground">Call 1-800-222-1222 for poison emergencies</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default NearestHospitalPage;