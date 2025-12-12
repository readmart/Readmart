import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { books } from "@/data/books";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { toast } from "@/hooks/use-toast";

const FeaturedBooks = () => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  // Get top 4 books by rating
  const featuredBooks = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const handleAddToCart = (e: React.MouseEvent, book: typeof books[0]) => {
    e.preventDefault();
    addToCart(book);
    toast({
      title: "Added to cart",
      description: `${book.title} has been added to your cart.`,
    });
  };

  const handleWishlist = (e: React.MouseEvent, book: typeof books[0]) => {
    e.preventDefault();
    if (isInWishlist(book.id)) {
      removeFromWishlist(book.id);
      toast({
        title: "Removed from wishlist",
        description: `${book.title} has been removed from your wishlist.`,
      });
    } else {
      addToWishlist(book);
      toast({
        title: "Added to wishlist",
        description: `${book.title} has been added to your wishlist.`,
      });
    }
  };

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Featured Collection
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Trending Books This Week
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Discover the most popular reads that everyone's talking about. From gripping thrillers to heartwarming romance.
          </p>
        </div>

        {/* Book Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book, index) => (
            <Link 
              to={`/book/${book.id}`}
              key={book.id} 
              className="group relative overflow-hidden rounded-xl bg-card shadow-card transition-smooth hover:shadow-elevated hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Badge */}
              {book.originalPrice && (
                <div className="absolute left-3 top-3 z-10 rounded-full bg-gradient-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Sale
                </div>
              )}

              {/* Wishlist Button */}
              <button 
                onClick={(e) => handleWishlist(e, book)}
                className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 shadow-sm backdrop-blur transition-smooth hover:bg-card ${
                  isInWishlist(book.id) ? "text-destructive" : "text-muted-foreground hover:text-destructive"
                }`}
                aria-label={isInWishlist(book.id) ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={`h-4 w-4 ${isInWishlist(book.id) ? "fill-current" : ""}`} />
              </button>

              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden bg-secondary">
                <img
                  src={book.image}
                  alt={book.title}
                  className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <span className="text-xs font-medium uppercase tracking-wider text-primary">
                  {book.category}
                </span>
                <h3 className="mt-1 font-heading text-base font-semibold text-foreground line-clamp-1">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-medium text-foreground">{book.rating}</span>
                  <span className="text-sm text-muted-foreground">({book.reviews})</span>
                </div>

                {/* Price & Action */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-lg font-bold text-primary">
                      ${book.price}
                    </span>
                    {book.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${book.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="gap-1.5"
                    onClick={(e) => handleAddToCart(e, book)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link to="/shop">
            <Button variant="outline" size="lg">
              View All Books
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;
