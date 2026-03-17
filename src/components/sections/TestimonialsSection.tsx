import FadeIn from "../animations/FadeIn";

const testimonials = [
  {
    name: "Jagriti Singh",
    rating: 4,
    text: "Absolutely stunning ambiance! The Santorini vibes are real. Alfredo pasta was creamy perfection and the mocktails were refreshing. Perfect for date nights!",
    platform: "Google",
  },
  {
    name: "Harshit Verma",
    rating: 5,
    text: "Best café in Jubilee Hills, hands down. The European architecture, string lights, and greenery make it so dreamy. The Margherita pizza is a must-try!",
    platform: "Google",
  },
  {
    name: "Ananya Rao",
    rating: 4,
    text: "Visited for my birthday brunch and it was magical. The staff decorated our table beautifully. Tiramisu and cappuccino combo is chef's kiss!",
    platform: "Zomato",
  },
  {
    name: "Imran Khan",
    rating: 4,
    text: "The outdoor seating during sunset is breathtaking. Great place for coffee meetings. Chicken popcorn and Kiwi Punch are my go-to orders every time.",
    platform: "Google",
  },
  {
    name: "Chandana Jain",
    rating: 4,
    text: "Such a pretty café! Every corner is Instagram-worthy. The Mediterranean Veg pizza and Earl Grey tea made my evening. Will definitely come back!",
    platform: "Google",
  },
  {
    name: "Shashidhar Reddy",
    rating: 4,
    text: "The place looks like you're in Europe. Great for family outings. Loved the hummus with pita and fresh lemon soda. Service was quick and friendly.",
    platform: "Zomato",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">What People Say</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Guest Reviews
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Don't just take our word for it — hear from our beloved guests.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="glass-card p-6 h-full flex flex-col">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className={`text-lg ${j < t.rating ? "text-accent" : "text-border"}`}>★</span>
                  ))}
                </div>
                <p className="font-body text-foreground/85 leading-relaxed flex-1 mb-4">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display text-primary font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-body font-medium text-foreground text-sm">{t.name}</p>
                      <p className="font-body text-xs text-muted-foreground">via {t.platform}</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
