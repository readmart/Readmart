import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";

const Wishlist = () => {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (book: typeof items[0]) => {
    addToCart(book);
    removeFromWishlist(book.id);
    toast({
      title: "Moved to cart",
      description: `${book.title} has been moved to your cart.`,
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-16">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-muted">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">
              Your wishlist is empty
            </h1>
            <p className="mt-2 text-muted-foreground">
              Save books you love for later.
            </p>
            <Link to="/shop">
              <Button className="mt-6">Browse Books</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
              My Wishlist
            </h1>
            <p className="mt-2 text-muted-foreground">
              {items.length} {items.length === 1 ? "book" : "books"} saved
            </p>
          </div>
          <Button variant="outline" onClick={clearWishlist}>
            Clear All
          </Button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((book) => (
            <div
              key={book.id}
              className="group relative overflow-hidden rounded-xl border border-border bg-card"
            >
              <button
                onClick={() => {
                  removeFromWishlist(book.id);
                  toast({
                    title: "Removed from wishlist",
                    description: `${book.title} has been removed.`,
                  });
                }}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-muted-foreground shadow-sm backdrop-blur transition-smooth hover:bg-destructive hover:text-destructive-foreground"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              <Link to={`/book/${book.id}`}>
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="p-4">
                <Link to={`/book/${book.id}`}>
                  <h3 className="font-heading text-base font-semibold text-foreground line-clamp-1 hover:text-primary">
                    {book.title}
                  </h3>
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-foreground">
                    ${book.price}
                  </span>
                  <Button
                    size="sm"
                    className="gap-1.5"
                    onClick={() => handleMoveToCart(book)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Wishlist;
