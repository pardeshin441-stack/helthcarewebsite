import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Award, 
  Shield, 
  Users, 
  Heart,
  Star,
  CheckCircle
} from "lucide-react";

const ContactPage = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 253 1234567", "+91 9876543210"],
      color: "text-blue-500"
    },
    {
      icon: Mail,
      title: "Email", 
      details: ["info@healthcarecompanion.com", "support@healthcarecompanion.com"],
      color: "text-green-500"
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Health Street, Medical Plaza", "Nashik, Maharashtra 422001, India"],
      color: "text-red-500"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"],
      color: "text-purple-500"
    }
  ];

  const certifications = [
    {
      title: "ISO 27001:2013",
      description: "Information Security Management",
      number: "CERT-ISO27001-2024-001",
      issuer: "BSI Group"
    },
    {
      title: "HIPAA Compliance",
      description: "Health Insurance Portability and Accountability Act",
      number: "HIPAA-COMP-2024-HC",
      issuer: "Healthcare Authority"
    },
    {
      title: "Medical Device License",
      description: "Digital Health Solutions Provider",
      number: "MDL-DHS-2024-0156",
      issuer: "Central Drugs Standard Control Organization"
    },
    {
      title: "Data Protection Compliance", 
      description: "Personal Data Protection Act Compliance",
      number: "DPC-PDPA-2024-789",
      issuer: "Data Protection Authority"
    }
  ];

  const teamMembers = [
    {
      name: "Atharva Pardeshi",
      role: "Software Developer",
      credentials: "B.Tech Computer Science",
      experience: "3+ years"
    },
    {
      name: "Suraj Parmale",
      role: "Frontend Developer",
      credentials: "B.Tech Information Technology",
      experience: "2+ years"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Users Served", icon: Users },
    { number: "99.9%", label: "Uptime", icon: Shield },
    { number: "4.8/5", label: "User Rating", icon: Star },
    { number: "24/7", label: "Support", icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Contact Us</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get in touch with our healthcare technology experts. We're here to help you with 
              any questions about our digital health solutions and services.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <IconComponent className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Get In Touch</h2>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <IconComponent className={`h-5 w-5 ${info.color} mt-0.5`} />
                          <div>
                            <h3 className="font-medium text-foreground">{info.title}</h3>
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-sm text-muted-foreground">{detail}</p>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">First Name</label>
                        <Input placeholder="Enter your first name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Last Name</label>
                        <Input placeholder="Enter your last name" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <Input type="email" placeholder="Enter your email" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Phone</label>
                      <Input type="tel" placeholder="Enter your phone number" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Subject</label>
                      <Input placeholder="Enter subject" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Message</label>
                      <Textarea placeholder="Enter your message" rows={4} />
                    </div>
                    <Button className="w-full">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Award className="h-6 w-6" />
              Certifications & Compliance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{cert.title}</h3>
                        <p className="text-sm text-muted-foreground">{cert.description}</p>
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Certificate Number:</span>
                        <Badge variant="outline">{cert.number}</Badge>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Issued by:</span>
                        <span className="font-medium">{cert.issuer}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Users className="h-6 w-6" />
              Our Expert Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {teamMembers.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-primary mb-2">{member.role}</p>
                    <p className="text-xs text-muted-foreground mb-1">{member.credentials}</p>
                    <Badge variant="secondary" className="text-xs">{member.experience}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;