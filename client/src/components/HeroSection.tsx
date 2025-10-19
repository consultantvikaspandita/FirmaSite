import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/IT_infrastructure_monitoring_hero_image_6126d4e7.png";

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-lg md:text-xl text-white/90 font-medium mb-4">
          Expert SolarWinds deployment, upgrades, management, migrations, transformations, and BAU support.
        </p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          Book a Free Consultation
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          To book a free consultation or have a free demo, feel free to reach out to us.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground border border-accent-border hover-elevate active-elevate-2"
            onClick={scrollToContact}
            data-testid="button-hero-contact"
          >
            Contact
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-background/20 backdrop-blur-sm text-white border-white/30 hover-elevate active-elevate-2"
            onClick={scrollToAbout}
            data-testid="button-hero-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
