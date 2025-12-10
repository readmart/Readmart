import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FeaturedBooks from "@/components/FeaturedBooks";
import Categories from "@/components/Categories";
import WhyChooseUs from "@/components/WhyChooseUs";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedBooks />
        <Categories />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
