import { Building2, Plane, ShoppingBag, Factory, Landmark, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const industries = [
  { icon: Landmark, name: "Banking" },
  { icon: Building2, name: "Insurance" },
  { icon: ShoppingBag, name: "Retail" },
  { icon: Factory, name: "Manufacturing" },
  { icon: Plane, name: "Airlines" },
];

const regions = [
  { icon: Globe, name: "Europe", count: "Multiple clients" },
  { icon: Globe, name: "United States", count: "Enterprise projects" },
  { icon: Globe, name: "United Kingdom", count: "Financial sector" },
];

export function ExperienceSection() {
  return (
    <section className="py-16 lg:py-24 w-full bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            6+ Years of Global Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Proven track record delivering IT Operations and Monitoring solutions 
            across diverse industries and global markets
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Industries Served
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Card
                  key={index}
                  className="hover-elevate transition-all duration-200"
                  data-testid={`card-industry-${index}`}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                    <div className="p-3 rounded-md bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {industry.name}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Global Reach
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((region, index) => {
              const Icon = region.icon;
              return (
                <Card
                  key={index}
                  className="hover-elevate transition-all duration-200"
                  data-testid={`card-region-${index}`}
                >
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 rounded-md bg-accent/10 flex-shrink-0">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {region.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {region.count}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
