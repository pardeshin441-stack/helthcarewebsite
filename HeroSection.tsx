import React from 'react';
import { Heart, Shield, Users, Clock } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="bg-gradient-healing min-h-[60vh] flex items-center justify-center relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary-soft rounded-full opacity-50"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 bg-secondary-soft rounded-full opacity-60"></div>
      <div className="absolute top-1/2 right-10 w-12 h-12 bg-accent rounded-full opacity-40"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-primary-soft p-4 rounded-full shadow-gentle">
              <Heart className="h-12 w-12 text-primary" />
            </div>
          </div>
          
          <h1 className="font-poppins text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Your Caring
            <span className="text-primary"> Health </span>
            Companion
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light leading-relaxed">
            More than just a health form – we're your digital wellness guide, 
            offering personalized care with the warmth of a trusted friend 💙
          </p>
          
          <div className="grid md:grid-cols-4 gap-6 mt-12">
            <div className="text-center">
              <div className="bg-white p-3 rounded-full shadow-gentle mx-auto w-fit mb-3">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-poppins font-semibold text-foreground mb-2">Personalized Care</h3>
              <p className="text-sm text-muted-foreground">Tailored advice based on your unique health profile</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-3 rounded-full shadow-gentle mx-auto w-fit mb-3">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-poppins font-semibold text-foreground mb-2">Trusted Guidance</h3>
              <p className="text-sm text-muted-foreground">Evidence-based recommendations you can rely on</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-3 rounded-full shadow-gentle mx-auto w-fit mb-3">
                <Users className="h-6 w-6 text-accent-warm" />
              </div>
              <h3 className="font-poppins font-semibold text-foreground mb-2">Compassionate Support</h3>
              <p className="text-sm text-muted-foreground">Understanding care that feels like family</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white p-3 rounded-full shadow-gentle mx-auto w-fit mb-3">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-poppins font-semibold text-foreground mb-2">Always Available</h3>
              <p className="text-sm text-muted-foreground">24/7 health insights whenever you need them</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;