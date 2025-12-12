import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-books.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-soft">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container relative">
        <div className="grid min-h-[calc(100vh-4rem)] items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
          {/* Content */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary animate-fade-in">
              <Sparkles className="h-4 w-4" />
              <span>Discover Your Next Favorite Read</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Your Home for{" "}
              <span className="text-gradient-primary">Amazing</span>{" "}
              <span className="text-gradient-accent">Books</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Explore thousands of books across every genre. From bestsellers to hidden gems, 
              find your perfect read and have it delivered right to your doorstep.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link to="/shop">
                <Button variant="default" size="lg" className="gap-2 w-full sm:w-auto">
                  Browse Books
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/shop?sort=newest">
                <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
                  <BookOpen className="h-5 w-5" />
                  New Arrivals
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <div className="text-center lg:text-left">
                <p className="font-heading text-3xl font-bold text-primary">50K+</p>
                <p className="mt-1 text-sm text-muted-foreground">Books Available</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-heading text-3xl font-bold text-accent">10K+</p>
                <p className="mt-1 text-sm text-muted-foreground">Happy Readers</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-heading text-3xl font-bold text-primary">500+</p>
                <p className="mt-1 text-sm text-muted-foreground">Authors</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 flex items-center justify-center lg:order-2 animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-2xl bg-gradient-hero opacity-20 animate-float" />
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-2xl bg-gradient-accent opacity-20 animate-float" style={{ animationDelay: "1s" }} />
              
              {/* Main image */}
              <div className="relative overflow-hidden rounded-2xl shadow-elevated">
                <img
                  src={heroImage}
                  alt="Cozy bookstore with stacked books and warm lighting"
                  className="h-auto w-full max-w-lg object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
