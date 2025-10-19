import { Card, CardContent } from "@/components/ui/card";
import { Award, CheckCircle2, Briefcase, GraduationCap } from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "Professional Experience",
    items: [
      "6+ years specializing in IT Operations & Monitoring",
      "Led end-to-end observability solutions with SolarWinds, Dynatrace, NetScout, and Splunk",
      "Reduced incident resolution time by 25% through proactive monitoring",
      "Managed 24/7 production environments for global enterprise clients",
    ],
  },
  {
    icon: CheckCircle2,
    title: "Key Achievements",
    items: [
      "Spearheaded migration from legacy tools to SolarWinds with 40% increased coverage",
      "Reduced monthly incidents from 10,000 to 6,500 through alert optimization",
      "Built custom automation scripts reducing manual workload significantly",
      "Led cross-functional teams across monitoring transformation projects",
    ],
  },
  {
    icon: Award,
    title: "Certifications & Recognition",
    items: [
      "5x SolarWinds Certified Professional (SAM, NPM, Architecture, DPA)",
      "3x NetScout Certified (nGeniusOne, nGeniusPulse)",
      "Microsoft Azure Fundamentals Certified",
      "President Award & National Youth Award recipient",
    ],
  },
  {
    icon: GraduationCap,
    title: "Core Expertise",
    items: [
      "Enterprise Monitoring: SolarWinds HCO, Dynatrace, NetScout, Splunk, Grafana",
      "Cloud & Virtualization: Azure, AWS, VMware, Hyper-V",
      "Automation: PowerShell, Python, Ansible, SQL, SWQL",
      "ITIL Framework & ServiceNow Integration",
    ],
  },
];

export function AboutMeSection() {
  return (
    <section className="py-16 lg:py-24 w-full bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            About Vikas Pandita
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            IT Operations, Observability & Monitoring Expert with proven expertise 
            in implementing and optimizing enterprise-grade monitoring solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {highlights.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card
                key={index}
                className="hover-elevate transition-all duration-200"
                data-testid={`card-about-${index}`}
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-md bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {section.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                        </div>
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="inline-block">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Education:</span> Master's in Computer Applications (M.C.A.) 
                - University of Jammu | Bachelor's in Computer Applications (B.C.A.) - G.G.M. Science College
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
