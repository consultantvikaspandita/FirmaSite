import aboutImage from "@assets/generated_images/Professional_consulting_team_collaboration_405f446a.png";

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 w-full bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              About Us
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-6">
              Our Beliefs
            </h2>
            <blockquote className="border-l-4 border-accent pl-6 py-4 bg-muted/30 rounded-r-md">
              <p className="text-lg lg:text-xl text-foreground leading-relaxed">
                We are a Swedish IT consulting firm specializing in IT Operations & Monitoring Services. 
                Our expertise in SolarWinds ensures your IT infrastructure stays healthy, efficient, and reliable. 
                We help businesses with deployment, upgrades, migrations, transformations, and day-to-day operations.
              </p>
            </blockquote>
          </div>
          <div className="relative">
            <img
              src={aboutImage}
              alt="Professional IT consulting team"
              className="w-full h-auto rounded-md shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
