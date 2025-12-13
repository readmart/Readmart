import { Users, BookOpen, Calendar, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const BookClub = () => {
  const benefits = [
    {
      icon: BookOpen,
      title: "Monthly Book Picks",
      description: "Curated selections from various genres chosen by our community",
    },
    {
      icon: Users,
      title: "Discussion Groups",
      description: "Connect with fellow readers in engaging book discussions",
    },
    {
      icon: Calendar,
      title: "Author Events",
      description: "Exclusive access to author meet-and-greets and readings",
    },
    {
      icon: MessageCircle,
      title: "Community Forum",
      description: "Share reviews, recommendations, and literary insights",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <Users className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              ReadMart Book Club
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Join our community of passionate readers. Discover new books, share insights, 
              and connect with fellow book lovers.
            </p>
            <Button size="lg" variant="secondary" className="mt-8">
              Join the Club
            </Button>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-center font-heading text-3xl font-bold">
              Why Join Our Book Club?
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="text-center">
                  <CardHeader>
                    <benefit.icon className="mx-auto h-10 w-10 text-primary" />
                    <CardTitle className="mt-4">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Current Read */}
        <section className="bg-muted py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-bold">This Month's Pick</h2>
              <p className="mt-4 text-muted-foreground">
                Join us as we explore this month's selected read together. Discussions 
                happen every Saturday at 3 PM.
              </p>
              <div className="mt-8">
                <Link to="/shop">
                  <Button>Browse Book Club Picks</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container text-center">
            <h2 className="font-heading text-3xl font-bold">Ready to Join?</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Membership is free! Sign up to receive updates on book picks, 
              discussion schedules, and exclusive events.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/signup">
                <Button size="lg">Create Account</Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">Contact Us</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BookClub;
