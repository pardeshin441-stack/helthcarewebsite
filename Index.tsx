import React from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import HealthForm from '@/components/HealthForm';
import HealthTip from '@/components/HealthTip';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <HeroSection />
      
      <main className="container mx-auto px-6 py-12 space-y-12">
        {/* Daily Health Tip */}
        <section id="tips">
          <HealthTip />
        </section>
        
        {/* Health Assessment Form */}
        <section id="assessment">
          <HealthForm />
        </section>
        
        {/* About Section */}
        <section id="about" className="text-center py-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-poppins text-3xl font-bold text-foreground">
              Healthcare Made Personal & Caring
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe healthcare guidance should feel warm, personal, and accessible. 
              Our platform combines smart health insights with the compassion of a caring friend, 
              helping you make informed decisions about your wellbeing every step of the way.
            </p>
            <div className="bg-secondary-soft p-8 rounded-lg shadow-gentle">
              <p className="text-foreground font-medium italic">
                "Your health journey deserves more than just forms and numbers – 
                it deserves understanding, support, and personalized care that feels like family." 💙
              </p>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-primary-soft py-8 mt-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            Made with ❤️ for your health and wellbeing | Always consult healthcare professionals for medical decisions
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
