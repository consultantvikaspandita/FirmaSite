import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, ArrowRightLeft, Cog, BarChart3, Puzzle } from "lucide-react";
import servicesImage from "@assets/generated_images/IT_operations_visualization_f76dc768.png";

const services = [
  {
    icon: Server,
    title: "Deployment & Setup",
    description: "Full-scale SolarWinds installation tailored to your environment.",
  },
  {
    icon: ArrowRightLeft,
    title: "Upgrades & Migrations",
    description: "Smooth upgrades and platform migrations with minimal downtime.",
  },
  {
    icon: Cog,
    title: "Day-to-Day Operations (BAU)",
    description: "Proactive monitoring, maintenance, and health checks.",
  },
  {
    icon: BarChart3,
    title: "Transformations & Optimization",
    description: "Improve monitoring strategy and observability across hybrid infrastructure.",
  },
  {
    icon: Puzzle,
    title: "Custom Integrations & Consulting",
    description: "Connect SolarWinds with other tools and train your team.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 w-full bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <img
            src={servicesImage}
            alt="IT Operations Visualization"
            className="w-full h-auto max-h-[400px] object-cover rounded-md shadow-lg mb-12"
          />
        </div>

        <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-12 text-center">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="hover-elevate transition-all duration-200"
                data-testid={`card-service-${index}`}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-md bg-accent/10">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
