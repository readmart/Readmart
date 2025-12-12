import { FileText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <FileText className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Terms of Service
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Please read these terms carefully before using ReadMart.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <p className="text-sm text-muted-foreground">
                Last updated: December 12, 2024
              </p>

              <div className="mt-8 space-y-8 text-muted-foreground">
                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    1. Acceptance of Terms
                  </h2>
                  <p className="mt-4">
                    By accessing and using ReadMart, you accept and agree to be bound by
                    the terms and provision of this agreement. If you do not agree to
                    abide by the above, please do not use this service.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    2. Use of Service
                  </h2>
                  <p className="mt-4">
                    You agree to use ReadMart only for lawful purposes. You are
                    prohibited from posting on or transmitting through ReadMart any
                    material that:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <li>Is unlawful, harmful, threatening, or abusive</li>
                    <li>Infringes on any patent, trademark, or copyright</li>
                    <li>Contains software viruses or any other malicious code</li>
                    <li>Constitutes unauthorized advertising or spam</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    3. Account Registration
                  </h2>
                  <p className="mt-4">
                    To access certain features, you may be required to create an account.
                    You agree to provide accurate, current, and complete information
                    during registration and to update such information to keep it
                    accurate, current, and complete.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    4. Orders and Payment
                  </h2>
                  <p className="mt-4">
                    When you place an order, you are offering to purchase a product on
                    and subject to these terms. All orders are subject to availability
                    and confirmation of the order price. We reserve the right to refuse
                    any order for any reason.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    5. Pricing and Availability
                  </h2>
                  <p className="mt-4">
                    All prices are in USD and are subject to change without notice. We
                    make every effort to display accurate pricing, but errors may occur.
                    If we discover a pricing error, we will contact you to confirm if
                    you wish to proceed at the correct price.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    6. Intellectual Property
                  </h2>
                  <p className="mt-4">
                    All content included on ReadMart, such as text, graphics, logos,
                    images, and software, is the property of ReadMart or its content
                    suppliers and is protected by international copyright laws.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    7. Limitation of Liability
                  </h2>
                  <p className="mt-4">
                    ReadMart shall not be liable for any indirect, incidental, special,
                    consequential, or punitive damages resulting from your access to or
                    use of, or inability to access or use, the services or any content.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    8. Changes to Terms
                  </h2>
                  <p className="mt-4">
                    We reserve the right to modify these terms at any time. We will
                    notify users of any changes by posting the new Terms of Service on
                    this page and updating the "Last updated" date.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    9. Contact Information
                  </h2>
                  <p className="mt-4">
                    If you have any questions about these Terms, please contact us at
                    legal@readmart.com or through our contact page.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
