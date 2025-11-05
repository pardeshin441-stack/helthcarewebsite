import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Ambulance, Hospital, AlertTriangle, MapPin } from "lucide-react";

const EmergencyPage = () => {
  const emergencyContacts = [
    {
      service: "National Emergency Services",
      number: "112",
      description: "For Police, Fire, Medical emergencies",
      icon: AlertTriangle,
      color: "text-red-500"
    },
    {
      service: "Ambulance Service",
      number: "108", 
      description: "24/7 Emergency ambulance service",
      icon: Ambulance,
      color: "text-blue-500"
    },
    {
      service: "Police Emergency",
      number: "100",
      description: "For immediate police assistance",
      icon: Phone,
      color: "text-orange-500"
    },
    {
      service: "Fire Emergency",
      number: "101",
      description: "Fire department emergency response",
      icon: Phone,
      color: "text-red-600"
    },
    {
      service: "Women Helpline",
      number: "1091",
      description: "24x7 helpline for women in distress",
      icon: Phone,
      color: "text-purple-500"
    },
    {
      service: "Child Helpline",
      number: "1098",
      description: "For child protection and emergency",
      icon: Phone,
      color: "text-green-500"
    }
  ];

  const nearestEmergencyHospitals = [
    {
      name: "Wockhardt Hospital Nashik",
      address: "Mumbai Naka, Nashik",
      phone: "+91 253 6618618",
      distance: "2.1 km",
      specialty: "24/7 Emergency & Trauma Care"
    },
    {
      name: "Ashoka Medicover Hospital",
      address: "Nashik Road",
      phone: "+91 253 2310613", 
      distance: "1.8 km",
      specialty: "Emergency Care & ICU"
    },
    {
      name: "Lotus Multi-Speciality Hospital",
      address: "CIDCO, Nashik Road",
      phone: "+91 253 2460460",
      distance: "3.5 km",
      specialty: "Emergency Care & Critical Care"
    }
  ];

  const makeCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-2">
              <AlertTriangle className="h-8 w-8 text-red-500" />
              Emergency Services
            </h1>
            <p className="text-lg text-muted-foreground">
              Quick access to emergency contact numbers and nearest hospitals in Nashik
            </p>
          </div>

          {/* Emergency Alert */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <div className="flex items-center gap-2 text-red-800">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-semibold">In case of life-threatening emergency, call 112 immediately!</span>
            </div>
          </div>

          {/* Emergency Contacts Grid */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Phone className="h-6 w-6" />
              Emergency Contact Numbers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {emergencyContacts.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <IconComponent className={`h-5 w-5 ${contact.color}`} />
                        {contact.service}
                      </CardTitle>
                      <CardDescription>{contact.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">{contact.number}</span>
                        <Button 
                          size="sm" 
                          onClick={() => makeCall(contact.number)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Nearest Emergency Hospitals */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Hospital className="h-6 w-6" />
              Nearest Emergency Hospitals
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {nearestEmergencyHospitals.map((hospital, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{hospital.name}</CardTitle>
                    <CardDescription className="text-sm text-blue-600">
                      {hospital.specialty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                        <span className="text-sm">{hospital.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium">{hospital.phone}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-sm font-medium text-green-600">{hospital.distance} away</span>
                        <div className="space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => makeCall(hospital.phone)}
                          >
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                          <Button 
                            size="sm"
                            onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(hospital.name + " " + hospital.address)}`, '_blank')}
                          >
                            <MapPin className="h-3 w-3 mr-1" />
                            Directions
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Emergency Tips</h3>
            <ul className="text-blue-800 space-y-1 text-sm">
              <li>• Stay calm and speak clearly when calling emergency services</li>
              <li>• Provide your exact location and nature of emergency</li>
              <li>• Don't hang up until instructed to do so</li>
              <li>• Keep emergency contact numbers saved in your phone</li>
              <li>• Know the nearest hospital route from your location</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmergencyPage;