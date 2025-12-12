import { Star, ShoppingCart, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { books } from "@/data/books";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { toast } from "@/hooks/use-toast";

const NewArrivals = () => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  // Get 4 newest books by publish date
  const newBooks = [...books]
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, 4);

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
    } else {
      addToWishlist(book);
      toast({
        title: "Added to wishlist",
        description: `${book.title} has been saved.`,
      });
    }
  };

  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
              Just Arrived
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
              New Arrivals
            </h2>
            <p className="mt-2 text-muted-foreground">
              Fresh off the press – the latest additions to our collection.
            </p>
          </div>
          <Link to="/shop?sort=newest">
            <Button variant="outline" className="gap-2">
              View All New
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Book Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newBooks.map((book, index) => (
            <Link 
              to={`/book/${book.id}`}
              key={book.id} 
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-smooth hover:shadow-card hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* New Badge */}
              <div className="absolute left-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                New
              </div>

              {/* Wishlist Button */}
              <button 
                onClick={(e) => handleWishlist(e, book)}
                className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 shadow-sm backdrop-blur transition-smooth hover:bg-card ${
                  isInWishlist(book.id) ? "text-destructive" : "text-muted-foreground hover:text-destructive"
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-4 w-4 ${isInWishlist(book.id) ? "fill-current" : ""}`} />
              </button>

              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <img
                  src={book.image}
                  alt={book.title}
                  className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-heading text-base font-semibold text-foreground line-clamp-1">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-medium text-foreground">{book.rating}</span>
                </div>

                {/* Price & Action */}
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-foreground">
                    ${book.price}
                  </span>
                  <Button 
                    variant="default" 
                    size="sm" 
                    onClick={(e) => handleAddToCart(e, book)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
