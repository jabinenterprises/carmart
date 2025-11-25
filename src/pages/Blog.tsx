import React from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/components/ImageWithFallback";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
}

const Blog = () => {
  const blogPosts: BlogPost[] = [
    {
      id: "1",
      title: "Top 10 Electric Vehicles to Watch in 2024",
      excerpt:
        "Discover the most exciting electric vehicles hitting the market this year, from affordable options to luxury performance EVs.",
      author: "Sarah Johnson",
      date: "November 15, 2024",
      category: "Electric Vehicles",
      image:
        "https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxlbGVjdHJpYyUyMHZlaGljbGV8ZW58MXx8fHwxNzYzNjgzNzc4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      featured: true,
    },
    {
      id: "2",
      title: "Complete Guide to Car Financing: What You Need to Know",
      excerpt:
        "Understanding your financing options can save you thousands. Learn about interest rates, loan terms, and how to get the best deal.",
      author: "Michael Chen",
      date: "November 10, 2024",
      category: "Financing",
      image:
        "https://images.unsplash.com/photo-1643142314913-0cf633d9bbb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZWFsZXJzaGlwJTIwc2hvd3Jvb218ZW58MXx8fHwxNzYzNjY1NTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      featured: true,
    },
    {
      id: "3",
      title: "SUV vs Sedan: Which is Right for Your Family?",
      excerpt:
        "Weighing the pros and cons of SUVs and sedans to help you make the best choice for your family's needs and lifestyle.",
      author: "Emily Rodriguez",
      date: "November 5, 2024",
      category: "Buying Guide",
      image:
        "https://images.unsplash.com/photo-1762788145271-7542ad382330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdXYlMjBjYXJ8ZW58MXx8fHwxNzYzNjYyNzM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "4",
      title: "Essential Maintenance Tips to Extend Your Car's Life",
      excerpt:
        "Regular maintenance is key to keeping your vehicle running smoothly. Here are the must-know tips every car owner should follow.",
      author: "David Williams",
      date: "October 28, 2024",
      category: "Maintenance",
      image:
        "https://images.unsplash.com/photo-1643142314913-0cf633d9bbb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZWFsZXJzaGlwJTIwc2hvd3Jvb218ZW58MXx8fHwxNzYzNjY1NTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "5",
      title: "The Rise of Hybrid Vehicles: Are They Worth It?",
      excerpt:
        "Hybrid technology has come a long way. Explore the benefits, costs, and whether a hybrid is the right choice for you.",
      author: "Jessica Taylor",
      date: "October 20, 2024",
      category: "Technology",
      image:
        "https://images.unsplash.com/photo-1762788145271-7542ad382330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdXYlMjBjYXJ8ZW58MXx8fHwxNzYzNjYyNzM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "6",
      title: "Trade-In Tips: Getting the Most for Your Current Vehicle",
      excerpt:
        "Maximize your trade-in value with these expert tips on timing, preparation, and negotiation strategies.",
      author: "Robert Martinez",
      date: "October 15, 2024",
      category: "Trade-Ins",
      image:
        "https://images.unsplash.com/photo-1658662160331-62f7e52e63de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWRhbiUyMGNhcnxlbnwxfHx8fDE3NjM2NjYwMjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-primary-foreground mb-6">
            Carmart <span className="text-accent">Blog</span>
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Expert advice, industry insights, and helpful tips for car buyers
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
              <div className="lg:grid lg:grid-cols-2">
                <div className="h-80 lg:h-auto">
                  <ImageWithFallback
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div
                    className="inline-block px-3 py-1 rounded-full text-sm mb-4 self-start"
                    style={{
                      backgroundColor: "var(--primary-orange)",
                      color: "white",
                      fontWeight: 600,
                    }}
                  >
                    Featured
                  </div>
                  <h2 className="mb-4" style={{ color: "var(--text-dark)" }}>
                    {featuredPost.title}
                  </h2>
                  <p className="mb-6" style={{ color: "var(--text-light)" }}>
                    {featuredPost.excerpt}
                  </p>
                  <div
                    className="flex items-center gap-6 mb-6"
                    style={{ color: "var(--text-light)" }}
                  >
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                  </div>
                  <button
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all hover:scale-105 self-start"
                    style={{
                      background: "linear-gradient(135deg, #0066cc, #004999)",
                      color: "white",
                      fontWeight: 600,
                    }}
                  >
                    Read Article
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts Grid */}
      <section className="py-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8" style={{ color: "var(--text-dark)" }}>
            Latest Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="h-52 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div
                    className="inline-block px-3 py-1 rounded-full text-sm mb-3"
                    style={{
                      backgroundColor: "var(--background-light)",
                      color: "var(--primary-blue)",
                      fontWeight: 600,
                    }}
                  >
                    {post.category}
                  </div>
                  <h3
                    className="mb-3 group-hover:text-blue-600 transition-colors"
                    style={{ color: "var(--text-dark)" }}
                  >
                    {post.title}
                  </h3>
                  <p className="mb-4" style={{ color: "var(--text-light)" }}>
                    {post.excerpt}
                  </p>
                  <div
                    className="flex items-center gap-4 text-sm mb-4"
                    style={{ color: "var(--text-light)" }}
                  >
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <button
                    className="inline-flex items-center gap-2 transition-colors group-hover:gap-3"
                    style={{ color: "var(--primary-blue)", fontWeight: 600 }}
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(135deg, #0066cc, #004999)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-4">Stay Updated</h2>
          <p className="text-xl text-white/90 mb-8">
            Subscribe to our newsletter for the latest automotive news and
            exclusive deals
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #ff6600, #cc5200)",
                color: "white",
                fontWeight: 600,
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Blog;
