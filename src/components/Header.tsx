import { ShoppingCart, User, Search, Menu, X, Heart, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import SearchDialog from "@/components/SearchDialog";
import readmartLogo from "@/assets/readmart-logo.jpg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { getItemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, isFounder } = useAuth();
  const itemCount = getItemCount();
  const wishlistCount = wishlistItems.length;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 transition-smooth hover:opacity-80">
            <img src={readmartLogo} alt="ReadMart" className="h-10 w-auto rounded" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link to="/shop" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              Shop
            </Link>
            <Link to="/categories" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              Categories
            </Link>
            <Link to="/about" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              About
            </Link>
            <Link to="/contact" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary">
              Contact
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <Button 
              variant="ghost" 
              size="icon" 
              aria-label="Search"
              onClick={() => setIsSearchOpen(true)}
              className="relative"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Link to="/wishlist">
              <Button variant="ghost" size="icon" aria-label="Wishlist" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    {wishlistCount}
                  </span>
                )}
              </Button>
            </Link>

            {isFounder && (
              <Link to="/founder-dashboard">
                <Button variant="ghost" size="icon" aria-label="Founder Dashboard" className="text-amber-500">
                  <Crown className="h-5 w-5" />
                </Button>
              </Link>
            )}
            
            <Link to={user ? "/account" : "/login"}>
              <Button variant="ghost" size="icon" aria-label="Account">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            
            <Link to="/cart">
              <Button variant="default" size="sm" className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Cart ({itemCount})</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="border-t border-border bg-card md:hidden">
            <nav className="container flex flex-col gap-4 py-4">
              <Link to="/shop" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                Shop
              </Link>
              <Link to="/categories" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                Categories
              </Link>
              <Link to="/about" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link to="/contact" className="text-sm font-medium text-muted-foreground transition-smooth hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <Link to="/wishlist" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" size="icon" aria-label="Wishlist" className="relative">
                    <Heart className="h-5 w-5" />
                    {wishlistCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                        {wishlistCount}
                      </span>
                    )}
                  </Button>
                </Link>
                {isFounder && (
                  <Link to="/founder-dashboard" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" size="icon" aria-label="Founder Dashboard" className="text-amber-500">
                      <Crown className="h-5 w-5" />
                    </Button>
                  </Link>
                )}
                <Link to={user ? "/account" : "/login"} onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" size="icon" aria-label="Account">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/cart" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="default" size="sm" className="gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    <span>Cart ({itemCount})</span>
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <SearchDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  );
};

export default Header;
