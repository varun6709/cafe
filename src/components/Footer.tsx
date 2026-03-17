const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div className="sm:col-span-2">
            <h3 className="font-display text-3xl font-bold mb-4">Lé Vantage</h3>
            <p className="font-body text-primary-foreground/70 leading-relaxed max-w-md">
              A breathtaking European-inspired café in Jubilee Hills, Hyderabad.
              Where Mediterranean charm meets Indian hospitality.
              Cafe • Continental • Coffee • Sandwiches • Pizza • Desserts
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "About", "Menu", "Gallery", "Reserve", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  className="font-body text-primary-foreground/60 hover:text-accent transition-colors text-sm"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Cuisines</h4>
            <div className="flex flex-wrap gap-2">
              {["Cafe", "Continental", "Coffee", "Sandwich", "Pizza", "Desserts", "Tea", "Beverages"].map((c) => (
                <span
                  key={c}
                  className="font-body text-xs bg-primary-foreground/10 text-primary-foreground/70 px-3 py-1 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-primary-foreground/50">
            © 2025 Lé Vantage Café Bar. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-body text-sm text-primary-foreground/50">
              ★ 4.4 • 3,087 Reviews on Google & Zomato
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
