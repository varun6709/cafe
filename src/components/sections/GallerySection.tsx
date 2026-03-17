import FadeIn from "../animations/FadeIn";
import heroImg from "@/assets/hero-cafe.jpg";
import aboutImg from "@/assets/about-interior.jpg";
import cappuccino from "@/assets/menu-cappuccino.jpg";
import mocktail from "@/assets/menu-mocktail.jpg";
import pizza from "@/assets/menu-pizza.jpg";
import dessert from "@/assets/menu-dessert.jpg";

const images = [heroImg, aboutImg, cappuccino, mocktail, pizza, dessert];

const GallerySection = () => {
  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Visual Feast</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Gallery
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Every corner of Lé Vantage is designed to delight. Take a peek into our world.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {images.map((img, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div
                className={`overflow-hidden rounded-lg sm:rounded-xl group cursor-pointer ${
                  i === 0 || i === 5 ? "md:row-span-2 aspect-square md:aspect-[3/4]" : "aspect-square"
                }`}
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
