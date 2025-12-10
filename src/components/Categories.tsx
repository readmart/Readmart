import { BookOpen, Bookmark, Sparkles, Users, Heart, Feather } from "lucide-react";

const categories = [
  {
    icon: BookOpen,
    title: "Fiction",
    description: "Novels, short stories & literary fiction",
    count: "12K+ Books",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Sparkles,
    title: "Mystery & Thriller",
    description: "Suspense, crime & detective stories",
    count: "8K+ Books",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Heart,
    title: "Romance",
    description: "Contemporary & historical love stories",
    count: "10K+ Books",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: Users,
    title: "Biography",
    description: "Memoirs & autobiographies",
    count: "5K+ Books",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Bookmark,
    title: "Self-Help",
    description: "Personal development & motivation",
    count: "6K+ Books",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Feather,
    title: "Poetry",
    description: "Classic & contemporary poetry",
    count: "3K+ Books",
    color: "bg-primary/10 text-primary",
  },
];

const Categories = () => {
  return (
    <section className="bg-card py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            Browse by Genre
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Explore Book Categories
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Find your next read from our extensive collection across all genres and interests.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <a
              key={category.title}
              href="#"
              className="group flex items-start gap-4 rounded-xl border border-border bg-background p-6 transition-smooth hover:border-primary/30 hover:shadow-soft animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${category.color}`}>
                <category.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-smooth">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-2 inline-block text-xs font-medium text-primary">
                  {category.count}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
