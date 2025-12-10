import { useParams, Link } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
  ChevronLeft,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { books } from "@/data/books";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const BookDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const book = books.find((b) => b.id === id);
  const relatedBooks = books.filter(
    (b) => b.category === book?.category && b.id !== id
  ).slice(0, 4);

  if (!book) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-16 text-center">
          <h1 className="font-heading text-2xl font-bold">Book not found</h1>
          <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">
            Return to shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(book, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${book.title} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm">
          <Link to="/" className="text-muted-foreground hover:text-primary">
            Home
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link to="/shop" className="text-muted-foreground hover:text-primary">
            Shop
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground">{book.title}</span>
        </nav>

        {/* Back Button */}
        <Link
          to="/shop"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Shop
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
            {book.originalPrice && (
              <div className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground">
                Sale
              </div>
            )}
            <img
              src={book.image}
              alt={book.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <span className="text-sm font-medium uppercase tracking-wider text-primary">
              {book.category}
            </span>
            <h1 className="mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
              {book.title}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              by {book.author}
            </p>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(book.rating)
                        ? "fill-accent text-accent"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="font-medium text-foreground">{book.rating}</span>
              <span className="text-muted-foreground">
                ({book.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-heading text-3xl font-bold text-foreground">
                ${book.price.toFixed(2)}
              </span>
              {book.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 text-muted-foreground leading-relaxed">
              {book.description}
            </p>

            {/* Book Info */}
            <div className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-border bg-muted/50 p-4">
              <div>
                <span className="text-sm text-muted-foreground">Pages</span>
                <p className="font-medium text-foreground">{book.pages}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Language</span>
                <p className="font-medium text-foreground">{book.language}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">ISBN</span>
                <p className="font-medium text-foreground">{book.isbn}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Published</span>
                <p className="font-medium text-foreground">
                  {new Date(book.publishDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium text-foreground">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                size="lg"
                className="flex-1 gap-2"
                onClick={handleAddToCart}
                disabled={!book.inStock}
              >
                <ShoppingCart className="h-5 w-5" />
                {book.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>

              <Button variant="outline" size="lg" className="gap-2">
                <Heart className="h-5 w-5" />
                Wishlist
              </Button>
            </div>

            {/* Features */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <Truck className="h-5 w-5 text-primary" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Free Shipping</p>
                  <p className="text-muted-foreground">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <Shield className="h-5 w-5 text-primary" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Secure Payment</p>
                  <p className="text-muted-foreground">100% protected</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <RotateCcw className="h-5 w-5 text-primary" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Easy Returns</p>
                  <p className="text-muted-foreground">30 day return policy</p>
                </div>
              </div>
            </div>

            {/* Share */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Share:</span>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              You May Also Like
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BookDetail;
