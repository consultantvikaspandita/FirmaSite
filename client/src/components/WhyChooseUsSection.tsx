import { Check } from "lucide-react";

const reasons = [
  "Deep expertise in SolarWinds & IT Operations",
  "Proven experience in end-to-end monitoring transformations",
  "Flexible engagement models: project-based or ongoing support",
  "Reliable, cost-effective, and client-focused",
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 lg:py-24 w-full bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-8">
          Why choose us?
        </h2>
        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-md bg-muted/30 hover-elevate transition-all duration-200"
              data-testid={`item-reason-${index}`}
            >
              <div className="flex-shrink-0 mt-0.5">
                <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center">
                  <Check className="h-4 w-4 text-accent" />
                </div>
              </div>
              <p className="text-lg text-foreground">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
