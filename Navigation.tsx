import React from 'react';
import { Heart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="bg-white shadow-gentle border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="bg-primary-soft p-2 rounded-full">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-poppins text-2xl font-bold text-primary">
              HealthCare Companion
            </h1>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              className={`transition-colors ${isActive('/') ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`transition-colors ${isActive('/about') ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              About
            </Link>
            <a href="#tips" className="text-foreground hover:text-primary transition-colors">
              Records
            </a>
            <Link 
              to="/hospitals" 
              className={`transition-colors ${isActive('/hospitals') ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Nearest Hospitals
            </Link>
            <Link 
              to="/emergency" 
              className={`transition-colors ${isActive('/emergency') ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Emergency
            </Link>
            <Link 
              to="/contact" 
              className={`transition-colors ${isActive('/contact') ? 'text-primary font-medium' : 'text-foreground hover:text-primary'}`}
            >
              Contact
            </Link>
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;