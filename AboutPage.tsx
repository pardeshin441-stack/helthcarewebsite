import React from 'react';
import Navigation from '@/components/Navigation';
import { Heart, Calculator, FileText, MapPin, Shield, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AboutPage = () => {
  const features = [
    {
      icon: Calculator,
      title: "BMI Calculator",
      description: "Instant BMI calculation with personalized health insights"
    },
    {
      icon: Heart,
      title: "Personalized Care & Diet",
      description: "Tailored health advice and dietary recommendations"
    },
    {
      icon: FileText,
      title: "Disease Record Tracking",
      description: "Comprehensive health history and symptom monitoring"
    },
    {
      icon: MapPin,
      title: "Nearby Hospitals",
      description: "Find nearest hospitals with specializations and contact info"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-poppins text-4xl md:text-5xl font-bold text-primary mb-4">
            About Us – HealthCare Companion
          </h1>
          <div className="w-24 h-1 bg-gradient-healing mx-auto rounded-full"></div>
        </div>

        {/* Introduction Section */}
        <section className="mb-16">
          <Card className="shadow-gentle border-0 bg-primary-soft/30">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-primary-soft p-4 rounded-full">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h2 className="font-poppins text-2xl font-semibold text-primary mb-4">
                Your Digital Health Companion
              </h2>
              <p className="text-lg text-foreground leading-relaxed max-w-3xl mx-auto">
                HealthCare Companion is a personalized healthcare platform designed to bridge the gap between you and quality healthcare. 
                We provide comprehensive health record tracking, instant BMI calculations, personalized care recommendations, 
                and help you locate nearby hospitals with ease. Our mission is to make healthcare guidance accessible, 
                trustworthy, and as caring as a friend.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Mission and Vision */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-gentle border-0">
              <CardHeader>
                <CardTitle className="font-poppins text-xl text-primary flex items-center gap-3">
                  <Shield className="h-6 w-6" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">
                  To provide accessible, personalized healthcare guidance that feels warm and supportive. 
                  We believe everyone deserves quality health insights without the complexity of traditional healthcare systems.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-gentle border-0">
              <CardHeader>
                <CardTitle className="font-poppins text-xl text-primary flex items-center gap-3">
                  <Heart className="h-6 w-6" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">
                  To create a world where basic healthcare guidance is just a click away, where technology meets compassion, 
                  and where every individual feels heard and supported in their health journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold text-primary mb-4">
              Key Features
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover the powerful tools designed to support your health journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-gentle border-0 hover:shadow-caring transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary-soft p-4 rounded-full w-fit mx-auto mb-4 group-hover:bg-primary-soft/80 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-poppins text-lg font-semibold text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="text-center">
          <Card className="shadow-gentle border-0 bg-gradient-to-br from-secondary-soft to-accent-warm/20">
            <CardContent className="p-8">
              <div className="flex justify-center mb-6">
                <div className="bg-secondary-soft p-4 rounded-full">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <h2 className="font-poppins text-2xl font-semibold text-secondary mb-4">
                Development Team
              </h2>
              <p className="text-lg text-foreground mb-2">
                <strong>Developed by Atharva Pardeshi & Team</strong>
              </p>
              <p className="text-muted-foreground">
                Crafted with ❤️ for your health and wellbeing
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;