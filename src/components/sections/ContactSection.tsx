import FadeIn from "../animations/FadeIn";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Visit Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find Us Here
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <FadeIn delay={0}>
            <div className="glass-card p-8 text-center">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Location</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                Plot 197/A & 197, Road 13,<br />
                Jubilee Hills, Hyderabad,<br />
                Telangana 500033
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="glass-card p-8 text-center">
              <div className="text-3xl mb-3">🕐</div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Hours</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                Monday – Sunday<br />
                11:00 AM – 11:30 PM<br />
                <span className="text-primary font-medium">Open Now</span>
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="glass-card p-8 text-center">
              <div className="text-3xl mb-3">📞</div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Contact</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                Phone: +91 9121191782<br />
                Email: hello@levantage.in<br />
                Instagram: @levantagecafe
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Map */}
        <FadeIn delay={300}>
          <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-xl h-60 sm:h-80">
            <iframe
              title="Lé Vantage Cafe Bar Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.6!2d78.4102!3d17.4318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c8add0581f%3A0x8abc68ae1ae21e10!2sL%C3%A9%20Vantage%20Cafe%20Bar!5e0!3m2!1sen!2sin!4v1710600000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ContactSection;
