import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import book1 from "@/assets/book-1.jpg";
import book2 from "@/assets/book-2.jpg";
import book3 from "@/assets/book-3.jpg";
import book4 from "@/assets/book-4.jpg";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
}

const books: Book[] = [
  {
    id: 1,
    title: "The Silent Shore",
    author: "Elena Rivers",
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 256,
    image: book1,
    badge: "Bestseller",
  },
  {
    id: 2,
    title: "Midnight Echoes",
    author: "James Crawford",
    price: 19.99,
    rating: 4.6,
    reviews: 189,
    image: book2,
    badge: "New",
  },
  {
    id: 3,
    title: "Forever Yours",
    author: "Sophie Hart",
    price: 16.99,
    originalPrice: 21.99,
    rating: 4.9,
    reviews: 412,
    image: book3,
  },
  {
    id: 4,
    title: "The Growth Mindset",
    author: "Dr. Michael Chen",
    price: 22.99,
    rating: 4.7,
    reviews: 328,
    image: book4,
    badge: "Popular",
  },
];

const BookCard = ({ book }: { book: Book }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-card shadow-card transition-smooth hover:shadow-elevated">
      {/* Badge */}
      {book.badge && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-gradient-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          {book.badge}
        </div>
      )}

      {/* Wishlist Button */}
      <button 
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-muted-foreground shadow-sm backdrop-blur transition-smooth hover:bg-card hover:text-destructive"
        aria-label="Add to wishlist"
      >
        <Heart className="h-4 w-4" />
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
        <h3 className="font-heading text-base font-semibold text-foreground line-clamp-1">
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
          <Button variant="default" size="sm" className="gap-1.5">
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

const FeaturedBooks = () => {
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
          {books.map((book, index) => (
            <div 
              key={book.id} 
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <BookCard book={book} />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Button variant="hero-outline" size="lg">
            View All Books
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;
