import { Search, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. Same-day delivery is available in select cities.",
      },
      {
        q: "How can I track my order?",
        a: "Once your order ships, you'll receive an email with a tracking number. You can also track your order in your account dashboard.",
      },
      {
        q: "Do you ship internationally?",
        a: "Yes, we ship to over 25 countries. International shipping typically takes 10-14 business days.",
      },
      {
        q: "Can I change my shipping address after placing an order?",
        a: "You can change your shipping address within 2 hours of placing your order. Contact our support team for assistance.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day return policy for all books in their original condition. Returns are free for all orders.",
      },
      {
        q: "How do I initiate a return?",
        a: "Go to your order history, select the item you want to return, and follow the prompts. You'll receive a prepaid shipping label.",
      },
      {
        q: "When will I receive my refund?",
        a: "Refunds are processed within 5-7 business days after we receive your returned item.",
      },
    ],
  },
  {
    category: "Payment",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and M-Pesa for select regions.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes, all transactions are encrypted using industry-standard SSL technology. We never store your full card details.",
      },
      {
        q: "Can I use multiple payment methods?",
        a: "Currently, we only support one payment method per order. Gift cards can be combined with other payment methods.",
      },
    ],
  },
  {
    category: "Account",
    questions: [
      {
        q: "How do I create an account?",
        a: "Click 'Sign Up' in the header and fill in your details. You can also sign up using your Google or Facebook account.",
      },
      {
        q: "I forgot my password. How do I reset it?",
        a: "Click 'Forgot Password' on the login page and enter your email. You'll receive a link to reset your password.",
      },
      {
        q: "How do I delete my account?",
        a: "Go to Account Settings and scroll to the bottom. Click 'Delete Account' and follow the confirmation steps.",
      },
    ],
  },
];

const quickLinks = [
  { title: "Shipping Information", href: "/shipping", icon: "🚚" },
  { title: "Returns & Exchanges", href: "/returns", icon: "↩️" },
  { title: "Track Your Order", href: "/track-order", icon: "📦" },
  { title: "Contact Support", href: "/contact", icon: "💬" },
];

const HelpCenter = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <h1 className="font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              How can we help?
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/90">
              Find answers to common questions or get in touch with our support team.
            </p>
            <div className="mx-auto mt-8 max-w-md">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for help..."
                  className="h-12 bg-card pl-12 text-base"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="border-b border-border py-12">
          <div className="container">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-smooth hover:border-primary hover:shadow-card"
                >
                  <span className="text-2xl">{link.icon}</span>
                  <span className="font-medium text-foreground">{link.title}</span>
                  <ChevronRight className="ml-auto h-5 w-5 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-center font-heading text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>

            <div className="mx-auto mt-12 max-w-3xl space-y-8">
              {faqs.map((category) => (
                <div key={category.category}>
                  <h3 className="mb-4 font-heading text-xl font-semibold text-foreground">
                    {category.category}
                  </h3>
                  <Accordion type="single" collapsible className="space-y-2">
                    {category.questions.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.category}-${index}`}
                        className="rounded-lg border border-border bg-card px-4"
                      >
                        <AccordionTrigger className="text-left font-medium hover:no-underline">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-muted/50 py-12">
          <div className="container text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Still need help?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Our support team is available 24/7 to assist you.
            </p>
            <Link to="/contact">
              <button className="mt-6 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-smooth hover:bg-primary/90">
                Contact Support
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HelpCenter;
