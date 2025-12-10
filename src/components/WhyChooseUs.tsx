import { Truck, ShieldCheck, CreditCard, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free shipping on orders over $30. Get your books within 2-5 business days.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "Your payments are protected with industry-standard encryption.",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description: "Multiple payment options including M-Pesa, cards, and more.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our friendly team is here to help you anytime, anywhere.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-gradient-hero py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground md:text-4xl">
            Why Choose ReadMart?
          </h2>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            We're committed to making your book shopping experience as delightful as reading itself.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10 backdrop-blur">
                <feature.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-primary-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-primary-foreground/70">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
