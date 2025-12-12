import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Percent, Clock, ArrowRight } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="py-12">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-hero p-8 md:p-12">
          {/* Background decoration */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/20 px-4 py-1.5 text-sm font-medium text-primary-foreground">
                <Percent className="h-4 w-4" />
                Limited Time Offer
              </div>
              <h2 className="mt-4 font-heading text-3xl font-bold text-primary-foreground md:text-4xl">
                Get 25% Off Your First Order
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/90">
                New to ReadMart? Use code <span className="font-bold">WELCOME25</span> at checkout and save on your first purchase.
              </p>
              
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <Link to="/shop">
                  <Button variant="accent" size="lg" className="gap-2">
                    Shop Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <div className="flex items-center gap-2 text-primary-foreground/80">
                  <Clock className="h-5 w-5" />
                  <span>Offer ends in 3 days</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex lg:justify-end">
              <div className="relative">
                <div className="rounded-2xl bg-primary-foreground/10 p-6 backdrop-blur">
                  <p className="text-center text-5xl font-bold text-primary-foreground">25%</p>
                  <p className="mt-2 text-center text-lg font-medium text-primary-foreground">OFF</p>
                  <p className="mt-4 rounded-lg bg-primary-foreground/20 px-4 py-2 text-center font-mono text-lg font-bold text-primary-foreground">
                    WELCOME25
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
