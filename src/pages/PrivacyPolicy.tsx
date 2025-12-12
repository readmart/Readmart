import { Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-16">
          <div className="container text-center">
            <Shield className="mx-auto h-12 w-12 text-primary-foreground" />
            <h1 className="mt-4 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Privacy Policy
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Your privacy matters to us. Learn how we collect, use, and protect your data.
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
                    1. Information We Collect
                  </h2>
                  <p className="mt-4">
                    We collect information you provide directly to us, such as when you
                    create an account, make a purchase, contact us, or participate in any
                    interactive features of our services. This information may include:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <li>Name, email address, and contact information</li>
                    <li>Billing and shipping addresses</li>
                    <li>Payment information (processed securely by our payment providers)</li>
                    <li>Order history and preferences</li>
                    <li>Communications you send to us</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    2. How We Use Your Information
                  </h2>
                  <p className="mt-4">We use the information we collect to:</p>
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <li>Process and fulfill your orders</li>
                    <li>Send you order confirmations and shipping updates</li>
                    <li>Respond to your comments, questions, and requests</li>
                    <li>Send promotional communications (with your consent)</li>
                    <li>Improve and personalize your shopping experience</li>
                    <li>Detect and prevent fraud</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    3. Information Sharing
                  </h2>
                  <p className="mt-4">
                    We do not sell, trade, or otherwise transfer your personal information
                    to outside parties except to trusted third parties who assist us in
                    operating our website, conducting our business, or serving you, so long
                    as those parties agree to keep this information confidential.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    4. Data Security
                  </h2>
                  <p className="mt-4">
                    We implement a variety of security measures to maintain the safety of
                    your personal information. All transactions are processed through a
                    secure server using SSL encryption technology.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    5. Cookies
                  </h2>
                  <p className="mt-4">
                    We use cookies to enhance your experience on our site. Cookies are
                    small files that a site or its service provider transfers to your
                    computer's hard drive through your web browser that enables the site's
                    systems to recognize your browser and capture and remember certain
                    information.
                  </p>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    6. Your Rights
                  </h2>
                  <p className="mt-4">You have the right to:</p>
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <li>Access the personal data we hold about you</li>
                    <li>Request correction of inaccurate data</li>
                    <li>Request deletion of your data</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Export your data in a portable format</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    7. Contact Us
                  </h2>
                  <p className="mt-4">
                    If you have any questions about this Privacy Policy, please contact us
                    at privacy@readmart.com or through our contact page.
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

export default PrivacyPolicy;
