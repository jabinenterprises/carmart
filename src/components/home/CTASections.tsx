import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PhoneCall, Calendar } from "lucide-react";

const CTASections = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* CTA Section 1 */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Browse our extensive inventory of quality vehicles and drive home in
            your dream car today
          </p>
          <Button
            onClick={() => navigate("/cars")}
            size="lg"
            className="bg-accent hover:bg-accent-light text-accent-foreground font-semibold px-8 text-lg h-14"
          >
            Browse All Vehicles
          </Button>
        </div>
      </section>

      {/* CTA Section 2 */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card p-8 rounded-lg hover-lift text-center">
              <PhoneCall className="h-16 w-16 mx-auto mb-4 text-accent" />
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Call Us Today
              </h3>
              <p className="text-muted-foreground mb-6">
                Speak with our expert team to discuss your needs and find the
                perfect vehicle
              </p>
              <Button
                onClick={() => navigate("/contact")}
                className="bg-primary hover:bg-primary-light text-primary-foreground"
              >
                Contact Us
              </Button>
            </div>

            <div className="bg-card p-8 rounded-lg hover-lift text-center">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-accent" />
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Schedule a Test Drive
              </h3>
              <p className="text-muted-foreground mb-6">
                Book a test drive and experience the thrill of your next vehicle
                firsthand
              </p>
              <Button
                onClick={() => navigate("/contact")}
                className="bg-primary hover:bg-primary-light text-primary-foreground"
              >
                Schedule Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTASections;
