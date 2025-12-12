import { RotateCcw, CheckCircle, Clock, Package } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const ReturnsPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <RotateCcw className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Returns & Exchanges
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Easy, hassle-free returns. Your satisfaction is our priority.
            </p>
          </div>
        </section>

        {/* Key Points */}
        <section className="border-b border-border py-12">
          <div className="container">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Clock,
                  title: "30-Day Returns",
                  description: "Return any book within 30 days of delivery",
                },
                {
                  icon: Package,
                  title: "Free Return Shipping",
                  description: "We provide prepaid return labels",
                },
                {
                  icon: CheckCircle,
                  title: "Quick Refunds",
                  description: "Refunds processed within 5-7 business days",
                },
              ].map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <point.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{point.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Policy Details */}
        <section className="py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Return Policy Details
              </h2>

              <div className="mt-8 space-y-8">
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    Eligibility
                  </h3>
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      Books must be in original condition (unread, unmarked)
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      Returns must be initiated within 30 days of delivery
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      Original packaging is preferred but not required
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      Gift receipts are accepted for store credit
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    How to Return
                  </h3>
                  <ol className="mt-4 space-y-4 text-muted-foreground">
                    {[
                      "Log in to your account and go to Order History",
                      "Select the item(s) you want to return",
                      "Choose your reason for return and submit",
                      "Print the prepaid shipping label we email you",
                      "Pack the item securely and drop it off at any carrier location",
                    ].map((step, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    Exchanges
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                    If you'd like a different book instead, we recommend returning the
                    original item for a refund and placing a new order. This ensures
                    you get your new book as quickly as possible.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    Non-Returnable Items
                  </h3>
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    <li>• Digital downloads and e-books</li>
                    <li>• Personalized or customized items</li>
                    <li>• Clearance items marked as final sale</li>
                    <li>• Items damaged through customer use</li>
                  </ul>
                </div>
              </div>

              <div className="mt-12 rounded-xl bg-muted/50 p-6 text-center">
                <p className="text-muted-foreground">
                  Need help with a return? Our support team is here to assist.
                </p>
                <Link to="/contact">
                  <Button className="mt-4">Contact Support</Button>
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

export default ReturnsPolicy;
