import { useState, useEffect } from "react";
import { Search, X, BookOpen } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { books } from "@/data/books";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filteredBooks = query.length > 0
    ? books.filter(
        (book) =>
          book.title.toLowerCase().includes(query.toLowerCase()) ||
          book.author.toLowerCase().includes(query.toLowerCase()) ||
          book.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const handleSelect = (bookId: string) => {
    onOpenChange(false);
    setQuery("");
    navigate(`/book/${bookId}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-lg">
        <DialogHeader className="sr-only">
          <DialogTitle>Search Books</DialogTitle>
        </DialogHeader>
        <div className="flex items-center border-b border-border px-4">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search books, authors..."
            className="h-14 border-0 px-4 text-base focus-visible:ring-0"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {query.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground">
              <BookOpen className="mx-auto h-10 w-10 opacity-50" />
              <p className="mt-2 text-sm">Start typing to search books...</p>
              <p className="mt-1 text-xs">
                Press <kbd className="rounded bg-muted px-1.5 py-0.5">⌘K</kbd> to open search
              </p>
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground">
              <p className="text-sm">No books found for "{query}"</p>
              <Link
                to="/shop"
                onClick={() => onOpenChange(false)}
                className="mt-2 inline-block text-sm text-primary hover:underline"
              >
                Browse all books
              </Link>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredBooks.map((book) => (
                <button
                  key={book.id}
                  onClick={() => handleSelect(book.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-smooth hover:bg-muted"
                >
                  <div className="h-12 w-9 shrink-0 overflow-hidden rounded bg-muted">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">
                      {book.title}
                    </p>
                    <p className="truncate text-sm text-muted-foreground">
                      {book.author} • {book.category}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-primary">
                    ${book.price}
                  </span>
                </button>
              ))}
              <Link
                to={`/shop?search=${encodeURIComponent(query)}`}
                onClick={() => onOpenChange(false)}
                className="flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-primary hover:bg-muted"
              >
                View all results for "{query}"
              </Link>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;
