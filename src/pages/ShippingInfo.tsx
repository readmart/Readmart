import { Truck, Clock, Globe, MapPin, Package, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const shippingOptions = [
  {
    name: "Standard Shipping",
    time: "5-7 business days",
    price: "$4.99",
    description: "Free on orders over $50",
    icon: Package,
  },
  {
    name: "Express Shipping",
    time: "2-3 business days",
    price: "$9.99",
    description: "Priority handling and delivery",
    icon: Truck,
  },
  {
    name: "Same-Day Delivery",
    time: "Same day",
    price: "$14.99",
    description: "Available in select cities",
    icon: Clock,
  },
];

const ShippingInfo = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <Truck className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Shipping Information
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Everything you need to know about getting your books delivered.
            </p>
          </div>
        </section>

        {/* Shipping Options */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-center font-heading text-3xl font-bold text-foreground">
              Shipping Options
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Choose the delivery speed that works best for you.
            </p>

            <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
              {shippingOptions.map((option) => (
                <div
                  key={option.name}
                  className="rounded-xl border border-border bg-card p-6 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <option.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">
                    {option.name}
                  </h3>
                  <p className="mt-2 text-2xl font-bold text-primary">{option.price}</p>
                  <p className="mt-1 text-muted-foreground">{option.time}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{option.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Areas */}
        <section className="bg-muted/50 py-16">
          <div className="container">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <Globe className="h-10 w-10 text-primary" />
                <h2 className="mt-4 font-heading text-3xl font-bold text-foreground">
                  We Ship Worldwide
                </h2>
                <p className="mt-4 text-muted-foreground">
                  ReadMart delivers to over 25 countries across the globe. International
                  shipping typically takes 10-14 business days, depending on the destination.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "United States & Canada",
                    "United Kingdom & Europe",
                    "Australia & New Zealand",
                    "East & Southern Africa",
                    "Select Asian countries",
                  ].map((region) => (
                    <li key={region} className="flex items-center gap-3 text-foreground">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      {region}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="rounded-2xl bg-card p-8 shadow-card">
                  <MapPin className="h-16 w-16 text-primary" />
                  <p className="mt-4 text-center text-muted-foreground">
                    Enter your address at checkout to see available shipping options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-center font-heading text-3xl font-bold text-foreground">
              Shipping FAQ
            </h2>

            <div className="mx-auto mt-12 max-w-3xl space-y-6">
              {[
                {
                  q: "When will my order ship?",
                  a: "Orders placed before 2 PM (local time) are processed the same day. Orders placed after 2 PM are processed the next business day.",
                },
                {
                  q: "Can I change my shipping address?",
                  a: "You can change your shipping address within 2 hours of placing your order. Contact our support team for assistance.",
                },
                {
                  q: "Do you offer free shipping?",
                  a: "Yes! Standard shipping is free on all orders over $50. Look for the free shipping threshold at checkout.",
                },
                {
                  q: "What if my package is lost or damaged?",
                  a: "Contact our support team immediately. We'll work with the carrier to locate your package or send a replacement at no extra cost.",
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-lg border border-border bg-card p-6">
                  <h3 className="font-semibold text-foreground">{faq.q}</h3>
                  <p className="mt-2 text-muted-foreground">{faq.a}</p>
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

export default ShippingInfo;
