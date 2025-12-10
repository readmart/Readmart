import { Link } from "react-router-dom";
import {
  BookOpen,
  Lightbulb,
  Heart,
  Rocket,
  Coffee,
  Palette,
  Music,
  Globe,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories } from "@/data/books";

const iconMap: Record<string, React.ElementType> = {
  fiction: BookOpen,
  "non-fiction": Lightbulb,
  "self-help": Heart,
  technology: Rocket,
  cooking: Coffee,
  fantasy: Palette,
  romance: Heart,
  psychology: GraduationCap,
  finance: Briefcase,
  biography: Globe,
};

const colorMap: Record<string, string> = {
  fiction: "bg-blue-500/10 text-blue-600",
  "non-fiction": "bg-purple-500/10 text-purple-600",
  "self-help": "bg-pink-500/10 text-pink-600",
  technology: "bg-cyan-500/10 text-cyan-600",
  cooking: "bg-orange-500/10 text-orange-600",
  fantasy: "bg-indigo-500/10 text-indigo-600",
  romance: "bg-rose-500/10 text-rose-600",
  psychology: "bg-green-500/10 text-green-600",
  finance: "bg-emerald-500/10 text-emerald-600",
  biography: "bg-amber-500/10 text-amber-600",
};

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <h1 className="font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Browse Categories
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Discover books across all genres. From gripping fiction to
              practical guides, find your next great read.
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categories.map((category) => {
                const Icon = iconMap[category.id] || BookOpen;
                const colorClass = colorMap[category.id] || "bg-primary/10 text-primary";

                return (
                  <Link
                    key={category.id}
                    to={`/shop?category=${category.id}`}
                    className="group rounded-xl border border-border bg-card p-6 transition-smooth hover:border-primary hover:shadow-card"
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl ${colorClass}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-semibold text-foreground group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      {category.count} books available
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Category */}
        <section className="border-t border-border bg-muted/50 py-16">
          <div className="container">
            <div className="rounded-2xl bg-gradient-hero p-8 md:p-12">
              <div className="mx-auto max-w-2xl text-center">
                <span className="inline-block rounded-full bg-primary-foreground/20 px-4 py-1 text-sm font-medium text-primary-foreground">
                  Featured Collection
                </span>
                <h2 className="mt-4 font-heading text-3xl font-bold text-primary-foreground md:text-4xl">
                  Best Sellers of 2024
                </h2>
                <p className="mt-4 text-lg text-primary-foreground/90">
                  Explore our most popular titles this year. Hand-picked by our
                  team and loved by readers.
                </p>
                <Link to="/shop">
                  <button className="mt-6 rounded-lg bg-accent px-6 py-3 font-medium text-accent-foreground transition-smooth hover:bg-accent/90">
                    View Collection
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CategoriesPage;
