import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      <HeroSection />

      <div className="features">
        <FeatureCard
          title="React"
          description="Learn modern frontend development."
        />

        <FeatureCard
          title="Projects"
          description="Build real-world applications."
        />

        <FeatureCard
          title="Responsive Design"
          description="Create mobile-friendly websites."
        />
      </div>

      <TestimonialSection />
      <CTABanner />
      <Footer />
    </>
  );
}

export default LandingPage;