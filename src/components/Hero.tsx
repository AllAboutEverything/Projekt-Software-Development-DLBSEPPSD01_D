import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Calendar, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-hero">
        <div className="absolute inset-0 bg-black/20" />
        <img 
          src={heroImage} 
          alt="Modern study environment with organized workspace"
          className="w-full h-full object-cover mix-blend-overlay opacity-30"
        />
      </div>
      
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-16 h-16 bg-primary/10 rounded-full blur-xl animate-float" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent/10 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}} />
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-warning/10 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Smart Study
            <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
              Hub
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your academic journey with intelligent study management, 
            organized notes, and productive collaboration tools.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link to="/dashboard">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-strong text-lg px-8 py-6 rounded-xl transition-smooth"
            >
              Start Studying Smart
            </Button>
          </Link>
          <Button 
            variant="outline" 
            size="lg"
            className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm text-lg px-8 py-6 rounded-xl transition-smooth"
          >
            Explore Features
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: BookOpen,
              title: "Smart Notes",
              description: "Organize and search your study materials intelligently",
              link: "/notes"
            },
            {
              icon: Target,
              title: "Goal Tracking",
              description: "Set and achieve your academic objectives",
              link: "/goals"
            },
            {
              icon: Calendar,
              title: "Study Planner",
              description: "Schedule your learning sessions effectively",
              link: "/planner"
            },
            {
              icon: Users,
              title: "Collaboration",
              description: "Study together with peers and share knowledge",
              link: "/dashboard"
            }
          ].map((feature, index) => (
            <Link key={index} to={feature.link}>
              <Card 
                className="bg-white/10 backdrop-blur-md border-white/20 p-6 text-white transition-smooth hover:bg-white/15 hover:scale-105 cursor-pointer"
              >
                <feature.icon className="w-8 h-8 mb-4 text-primary-glow mx-auto" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-white/80 text-sm">{feature.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;