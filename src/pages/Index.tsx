import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <div className="bg-background py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Study Experience?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of students who have already improved their academic performance with Smart Study Hub.
          </p>
          <Link to="/auth">
            <button className="bg-gradient-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-medium transition-smooth">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;