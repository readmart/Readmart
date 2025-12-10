import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Book } from "@/data/books";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

interface BookCardProps {
  book: Book;
}

const BookCard = ({ book }: BookCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(book);
    toast({
      title: "Added to cart",
      description: `${book.title} has been added to your cart.`,
    });
  };

  return (
    <Link
      to={`/book/${book.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-smooth hover:shadow-elevated hover:-translate-y-1"
    >
      {/* Badge */}
      {book.originalPrice && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
          Sale
        </div>
      )}

      {/* Wishlist Button */}
      <button
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 text-muted-foreground backdrop-blur-sm transition-smooth hover:bg-card hover:text-accent"
        onClick={(e) => e.preventDefault()}
        aria-label="Add to wishlist"
      >
        <Heart className="h-4 w-4" />
      </button>

      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={book.image}
          alt={book.title}
          className="h-full w-full object-cover transition-smooth group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          {book.category}
        </span>
        <h3 className="mt-1 font-heading text-base font-semibold text-foreground line-clamp-2">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="text-sm font-medium text-foreground">
            {book.rating}
          </span>
          <span className="text-sm text-muted-foreground">
            ({book.reviews})
          </span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-lg font-bold text-foreground">
              ${book.price.toFixed(2)}
            </span>
            {book.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${book.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <Button
            size="icon"
            variant="default"
            className="h-9 w-9"
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
