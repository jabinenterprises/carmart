import React from "react";
import {
  Award,
  Users,
  Target,
  TrendingUp,
  Car,
  ThumbsUp,
  Smile,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Quality First",
      description:
        "Every vehicle undergoes rigorous inspection to ensure the highest standards of quality and reliability.",
    },
    {
      icon: Users,
      title: "Customer Focused",
      description:
        "Your satisfaction is our priority. We're not happy until you're driving away in the perfect vehicle with a smile on your face.",
    },
    {
      icon: Target,
      title: "Transparency",
      description:
        "Honest pricing, detailed vehicle history, and no hidden fees. What you see is what you get.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description:
        "Embracing the latest automotive technology and sustainable transportation solutions for tomorrow.",
    },
  ];

  return (
    <div className="">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-primary-foreground mb-6">
            About <span className="text-accent">Carmart</span>
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Your trusted partner in finding the perfect vehicle
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded in 2004, Carmart has been serving the community with
                integrity, transparency, and exceptional customer service. What
                started as a small family-owned dealership has grown into one of
                the region's most trusted automotive retailers.
              </p>
              <p className="text-muted-foreground mb-4">
                We believe that buying a car should be an exciting and
                stress-free experience. That's why we've built our reputation on
                honest dealings, competitive pricing, and going the extra mile
                for every customer who walks through our doors.
              </p>
              <p className="text-muted-foreground">
                Our team of automotive experts is passionate about helping you
                find the perfect vehicle that fits your lifestyle and budget.
                Whether you're looking for a reliable family SUV, a
                fuel-efficient commuter car, or a powerful truck for work, we
                have the inventory and expertise to help you make the right
                choice.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1643142314913-0cf633d9bbb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZWFsZXJzaGlwJTIwc2hvd3Jvb218ZW58MXx8fHwxNzYzNjY1NTY2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our Showroom"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section
        className="py-16"
        style={{ backgroundColor: "var(--background-light)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              style={{ color: "var(--text-dark)" }}
              className="text-3xl font-bold"
            >
              Our Core Values
            </h2>
            <p className="mt-3 text-xl" style={{ color: "var(--text-light)" }}>
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-[#fb7f00]/20">
                  <value.icon className="w-8 h-8 text-[#fb7f00]" />
                </div>
                <h3
                  className="mb-3 text-lg font-semibold"
                  style={{ color: "var(--text-dark)" }}
                >
                  {value.title}
                </h3>
                <p style={{ color: "var(--text-light)" }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Clock,
                number: "10+",
                label: "Years in Business",
              },
              {
                icon: Smile,
                number: "400+",
                label: "Happy Customers",
              },
              {
                icon: Car,
                number: "300+",
                label: "Vehicles Sold",
              },
              {
                icon: ThumbsUp,
                number: "98%",
                label: "Customer Satisfaction",
              },
            ].map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
                  <p className="text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </p>
                  <p className="text-muted-foreground font-semibold text-lg">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Visit us today and experience the difference of working with a
            dealership that truly cares.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/cars">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90 transition-colors">
                Browse Inventory
              </button>
            </a>
            <a href="/contact">
              <button className="px-8 py-3 bg-transparent border-2 border-accent-foreground text-accent-foreground rounded-md font-semibold hover:bg-accent-foreground hover:text-accent transition-colors">
                Contact Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
