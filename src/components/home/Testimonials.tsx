import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

// import "../../style.css";
import "../../swiper/swiper.css";
import "swiper/swiper-bundle.css";

import { Pagination, Autoplay, Navigation, Controller } from "swiper/modules";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    text: "Excellent service! Found my dream car at an unbeatable price. The team was professional and helpful throughout.",
    initials: "SJ",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    text: "The financing process was smooth and transparent. Highly recommend AutoDrive for anyone looking for quality vehicles.",
    initials: "MC",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 5,
    text: "Amazing experience from start to finish. The staff went above and beyond to ensure I got the perfect car for my family.",
    initials: "ER",
  },
  {
    id: 4,
    name: "David Thompson",
    rating: 5,
    text: "Best car buying experience I've ever had. Fair prices, no pressure, and excellent customer service.",
    initials: "DT",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    rating: 5,
    text: "I'm thrilled with my new SUV! The selection was great and the trade-in value for my old car was very fair.",
    initials: "LA",
  },
  {
    id: 6,
    name: "James Wilson",
    rating: 5,
    text: "Professional, courteous, and efficient. AutoDrive made buying a car easy and stress-free. Will definitely return!",
    initials: "JW",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = testimonials.length - itemsPerView;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [itemsPerView]);

  const visibleTestimonials = testimonials.slice(
    currentIndex,
    currentIndex + itemsPerView
  );

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          What Our <span className="text-accent">Customers</span> Say
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Don't just take our word for it - hear from our satisfied customers
        </p>

        {/* <div className="relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-card hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12 bg-primary">
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <div className="flex gap-1">
                        {Array.from({ length: testimonial.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 fill-accent text-accent"
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: testimonials.length - itemsPerView + 1 }).map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === index ? "w-8 bg-accent" : "w-2 bg-muted"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            )}
          </div>
        </div> */}

        <div>
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            speed={3000}
            loop={true}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            modules={[Autoplay, Pagination, Navigation, Controller]}
            className="mySwiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index} className="mb-10">
                <Card key={testimonial.id} className="bg-card hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="h-12 w-12 bg-primary">
                        <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {testimonial.name}
                        </h4>
                        <div className="flex gap-1">
                          {Array.from({ length: testimonial.rating }).map(
                            (_, i) => (
                              <Star
                                key={i}
                                className="h-4 w-4 fill-accent text-accent"
                              />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground italic">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>

          <style>{`
          .swiper-pagination-bullet-active {
          width: 20px;
          height: 8px;
          border-radius: 20px;
          background-color: #007bff; /* Active color */
          transform: scale(1.3); /* Slightly bigger */
        }

        // .mySwiper{
        // gap: 20px;
        // display: flex;
        // }

        .swiper-pagination.swiper-pagination-clickable.swiper-pagination-bullets.swiper-pagination-horizontal {
        top: 200px
        }
          `}</style>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
