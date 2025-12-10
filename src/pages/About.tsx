import {
  BookOpen,
  Heart,
  Users,
  Globe,
  Award,
  TrendingUp,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import readmartLogo from "@/assets/readmart-logo.jpg";

const About = () => {
  const stats = [
    { icon: BookOpen, value: "50,000+", label: "Books Available" },
    { icon: Users, value: "100,000+", label: "Happy Readers" },
    { icon: Globe, value: "25+", label: "Countries Served" },
    { icon: Award, value: "15+", label: "Years Experience" },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "/src/assets/book-1.jpg",
    },
    {
      name: "Michael Chen",
      role: "Head of Curation",
      image: "/src/assets/book-2.jpg",
    },
    {
      name: "Emily Williams",
      role: "Customer Experience",
      image: "/src/assets/book-3.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-hero py-20">
          <div className="container relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <img
                src={readmartLogo}
                alt="ReadMart"
                className="mx-auto mb-8 h-24 w-auto rounded-lg"
              />
              <h1 className="font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
                About ReadMart
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/90">
                We're passionate about connecting readers with their next
                favorite book. Since 2009, we've been on a mission to make
                quality literature accessible to everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-card py-12">
          <div className="container">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <stat.icon className="h-7 w-7 text-primary" />
                  </div>
                  <p className="mt-4 font-heading text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16">
          <div className="container">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-heading text-3xl font-bold text-foreground">
                  Our Story
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    ReadMart was born from a simple belief: everyone deserves
                    access to great books. What started as a small online
                    bookshop in 2009 has grown into a beloved destination for
                    book lovers worldwide.
                  </p>
                  <p>
                    Our team of passionate bibliophiles carefully curates every
                    title in our collection, from timeless classics to the
                    latest releases. We believe that the right book at the right
                    time can change a life.
                  </p>
                  <p>
                    Today, we serve readers across 25+ countries, but our
                    commitment remains the same: to provide exceptional books,
                    outstanding service, and a community where book lovers can
                    connect and discover.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/src/assets/hero-books.jpg"
                  alt="Books collection"
                  className="rounded-2xl shadow-elevated"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-muted/50 py-16">
          <div className="container">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Our Values
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                These core values guide everything we do at ReadMart
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  Passion for Reading
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We live and breathe books. Our love for literature drives
                  every decision we make.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  Community First
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We're building more than a bookstore – we're nurturing a
                  community of readers.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                  Continuous Growth
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We constantly evolve to better serve our readers and stay
                  ahead of the curve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="container">
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Meet Our Team
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                The passionate people behind ReadMart
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="mx-auto h-32 w-32 overflow-hidden rounded-full bg-muted">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
