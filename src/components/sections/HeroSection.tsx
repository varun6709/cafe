import BlurText from "../animations/BlurText";
import FadeIn from "../animations/FadeIn";
import heroImg from "@/assets/hero-cafe.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Lé Vantage Cafe Bar exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <FadeIn delay={200}>
          <p className="font-body text-sm tracking-[0.4em] uppercase text-primary-foreground/80 mb-4">
            Jubilee Hills, Hyderabad
          </p>
        </FadeIn>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-tight">
          <BlurText text="Lé Vantage" delay={400} />
          <br />
          <span className="text-accent font-display italic font-medium text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            <BlurText text="Café & Bar" delay={800} />
          </span>
        </h1>

        <FadeIn delay={1000}>
          <p className="font-body text-base sm:text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto mb-8 leading-relaxed px-2">
            A breathtaking European-inspired café in the heart of Jubilee Hills.
            Where every sip tells a story and every bite is a masterpiece.
          </p>
        </FadeIn>

        <FadeIn delay={1200}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-body text-sm font-medium tracking-wide hover:bg-primary/90 transition-all hover:scale-105"
            >
              Explore Menu
            </a>
            <a
              href="#reserve"
              className="border-2 border-primary-foreground/50 text-primary-foreground px-8 py-3.5 rounded-full font-body text-sm font-medium tracking-wide hover:bg-primary-foreground/10 transition-all hover:scale-105"
            >
              Reserve a Table
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={1500}>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-8 sm:mt-12 text-primary-foreground/70 font-body text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="text-accent text-lg">★</span>
              <span>4.4 Rating</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-primary-foreground/40 hidden sm:block" />
            <span>3,087+ Reviews</span>
            <span className="w-1 h-1 rounded-full bg-primary-foreground/40 hidden sm:block" />
            <span>Since 2018</span>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/40 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-primary-foreground/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
