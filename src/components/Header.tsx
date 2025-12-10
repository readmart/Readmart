import { Book, ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 transition-smooth hover:opacity-80">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-hero">
            <Book className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold text-foreground">
            Read<span className="text-primary">Mart</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
            New Arrivals
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
            Best Sellers
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
            Categories
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
            Authors
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Account">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="default" size="sm" className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            <span>Cart (0)</span>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-border bg-card md:hidden">
          <nav className="container flex flex-col gap-4 py-4">
            <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              New Arrivals
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              Best Sellers
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              Categories
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              Authors
            </a>
            <div className="flex items-center gap-3 pt-2">
              <Button variant="ghost" size="icon" aria-label="Search">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Account">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="default" size="sm" className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Cart (0)</span>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
