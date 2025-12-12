import { Link } from "react-router-dom";
import { Home, Search, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex flex-1 items-center justify-center bg-background py-16">
        <div className="container text-center">
          <div className="mx-auto max-w-md">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-12 w-12 text-primary" />
            </div>
            
            <h1 className="mt-6 font-heading text-6xl font-bold text-foreground">
              404
            </h1>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-foreground">
              Page Not Found
            </h2>
            <p className="mt-4 text-muted-foreground">
              Oops! The page you're looking for seems to have wandered off. 
              Maybe it's lost in a good book somewhere.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/">
                <Button size="lg" className="w-full gap-2 sm:w-auto">
                  <Home className="h-4 w-4" />
                  Go Home
                </Button>
              </Link>
              <Link to="/shop">
                <Button variant="outline" size="lg" className="w-full gap-2 sm:w-auto">
                  <Search className="h-4 w-4" />
                  Browse Books
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
