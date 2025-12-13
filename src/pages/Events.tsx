import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Events = () => {
  const upcomingEvents = [
    {
      title: "Author Meet & Greet",
      date: "December 20, 2024",
      time: "3:00 PM - 5:00 PM",
      location: "ReadMart Kikuyu",
      description: "Meet local author Jane Wanjiku and get your copies signed.",
      type: "In-Person",
    },
    {
      title: "Children's Story Time",
      date: "Every Saturday",
      time: "10:00 AM - 11:00 AM",
      location: "ReadMart Kikuyu",
      description: "Interactive story sessions for children aged 4-10.",
      type: "In-Person",
    },
    {
      title: "Book Club Discussion",
      date: "December 28, 2024",
      time: "3:00 PM - 4:30 PM",
      location: "Online (Zoom)",
      description: "Monthly book club meeting discussing our December pick.",
      type: "Virtual",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <Calendar className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Events & Happenings
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Join us for author readings, book launches, community gatherings, 
              and more at ReadMart.
            </p>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-center font-heading text-3xl font-bold">
              Upcoming Events
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="bg-muted">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <Badge variant={event.type === "Virtual" ? "secondary" : "default"}>
                        {event.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <CardDescription className="mb-4">
                      {event.description}
                    </CardDescription>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <Button className="mt-4 w-full" variant="outline">
                      Register Interest
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Host an Event */}
        <section className="bg-muted py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <Users className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 font-heading text-3xl font-bold">
                Host Your Event at ReadMart
              </h2>
              <p className="mt-4 text-muted-foreground">
                Looking for a unique venue for your book launch, reading group, 
                or literary event? Our space is available for community gatherings.
              </p>
              <div className="mt-8">
                <Link to="/contact">
                  <Button size="lg">Inquire About Hosting</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16">
          <div className="container text-center">
            <h2 className="font-heading text-3xl font-bold">Never Miss an Event</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Subscribe to our newsletter to receive updates on upcoming events, 
              special promotions, and new arrivals.
            </p>
            <div className="mt-8">
              <Link to="/signup">
                <Button size="lg">Sign Up for Updates</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Events;
