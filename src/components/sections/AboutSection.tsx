import FadeIn from "../animations/FadeIn";
import CountUp from "../animations/CountUp";
import aboutImg from "@/assets/about-interior.jpg";

const AboutSection = () => {
  const stats = [
    { value: 4.4, suffix: "", label: "Rating", decimals: 1 },
    { value: 3087, suffix: "+", label: "Happy Reviews", decimals: 0 },
    { value: 6, suffix: "+", label: "Years Serving", decimals: 0 },
    { value: 80, suffix: "+", label: "Menu Items", decimals: 0 },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <FadeIn direction="right">
            <div className="relative">
              <img
                src={aboutImg}
                alt="Lé Vantage interior"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg hidden md:block">
                <p className="font-display text-3xl font-bold">Est.</p>
                <p className="font-display text-4xl font-bold">2018</p>
              </div>
            </div>
          </FadeIn>

          {/* Content */}
          <div>
            <FadeIn>
              <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Our Story</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                A Place Affording<br />
                <span className="italic text-primary">A Good View</span>
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4 text-lg">
                Lé Vantage Café Bar is a spectacularly beautiful European-inspired café nestled in the vibrant
                Jubilee Hills of Hyderabad. The literal translation of "Vantage" — a place affording a good view —
                perfectly describes this breathtaking space.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                With its Santorini-inspired white arched walls, lush hanging greenery, warm Edison bulb string lights,
                and vintage wooden furniture, every corner is Instagram-worthy. Whether you're here for a quiet coffee,
                a leisurely brunch, or sunset cocktails, Lé Vantage delivers an experience that transports you to the
                Mediterranean without leaving Hyderabad.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="font-display text-3xl font-bold text-primary">
                      <CountUp end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                    </p>
                    <p className="font-body text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
