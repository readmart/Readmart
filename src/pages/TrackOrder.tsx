import { useState } from "react";
import { Search, Package, Truck, CheckCircle, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TrackOrder = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [tracked, setTracked] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber && email) {
      setTracked(true);
    }
  };

  // Demo tracking data
  const trackingSteps = [
    { status: "Order Placed", date: "Dec 10, 2024 - 2:30 PM", completed: true },
    { status: "Payment Confirmed", date: "Dec 10, 2024 - 2:32 PM", completed: true },
    { status: "Shipped", date: "Dec 11, 2024 - 9:15 AM", completed: true },
    { status: "In Transit", date: "Dec 12, 2024 - 3:45 PM", completed: true },
    { status: "Out for Delivery", date: "Expected Dec 14, 2024", completed: false },
    { status: "Delivered", date: "", completed: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <Package className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Track Your Order
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Enter your order details to see real-time shipping updates.
            </p>
          </div>
        </section>

        {/* Tracking Form */}
        <section className="py-16">
          <div className="container">
            <div className="mx-auto max-w-xl">
              <form
                onSubmit={handleTrack}
                className="rounded-xl border border-border bg-card p-6 shadow-card"
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="orderNumber">Order Number</Label>
                    <Input
                      id="orderNumber"
                      placeholder="e.g., RM12345678"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Email used for order"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2" size="lg">
                    <Search className="h-4 w-4" />
                    Track Order
                  </Button>
                </div>
              </form>

              {/* Tracking Results */}
              {tracked && (
                <div className="mt-8 rounded-xl border border-border bg-card p-6">
                  <div className="mb-6 border-b border-border pb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Order Number</p>
                        <p className="font-semibold text-foreground">{orderNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className="font-semibold text-primary">In Transit</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-0">
                    {trackingSteps.map((step, index) => (
                      <div key={step.status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-full ${
                              step.completed
                                ? "bg-primary text-primary-foreground"
                                : "border-2 border-muted bg-card"
                            }`}
                          >
                            {step.completed ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : index === 4 ? (
                              <Truck className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                          {index < trackingSteps.length - 1 && (
                            <div
                              className={`h-12 w-0.5 ${
                                step.completed ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          )}
                        </div>
                        <div className="pb-8">
                          <p
                            className={`font-medium ${
                              step.completed ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {step.status}
                          </p>
                          {step.date && (
                            <p className="text-sm text-muted-foreground">{step.date}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-lg bg-muted/50 p-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Estimated Delivery:</strong> December 14, 2024
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      <strong>Carrier:</strong> FedEx Ground
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TrackOrder;
