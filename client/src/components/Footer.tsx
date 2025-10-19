export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 w-full bg-muted/30 border-t">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Enskild Firma
            </h3>
            <p className="text-sm text-muted-foreground">
              Expert SolarWinds IT Operations & Monitoring Services
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Deployment & Setup
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Upgrades & Migrations
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  BAU Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Legal
            </h3>
            <p className="text-sm text-muted-foreground">
              F-skatt approved
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Enskild Firma | All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
