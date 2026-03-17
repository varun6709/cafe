import { useState } from "react";
import FadeIn from "../animations/FadeIn";
import BlurText from "../animations/BlurText";

import cappuccino from "@/assets/menu-cappuccino.jpg";
import pizza from "@/assets/menu-pizza.jpg";
import pasta from "@/assets/menu-pasta.jpg";
import mocktail from "@/assets/menu-mocktail.jpg";
import starters from "@/assets/menu-starters.jpg";
import dessert from "@/assets/menu-dessert.jpg";
import sandwich from "@/assets/menu-sandwich.jpg";

const categories = [
  "All",
  "Coffee & Tea",
  "Starters",
  "Pizza",
  "Pasta & Mains",
  "Mocktails",
  "Sandwiches",
  "Desserts",
];

const menuItems = [
  { name: "Cappuccino", price: "₹220", category: "Coffee & Tea", image: cappuccino, tag: "Bestseller" },
  { name: "Espresso", price: "₹180", category: "Coffee & Tea", image: cappuccino, tag: "" },
  { name: "Latte", price: "₹250", category: "Coffee & Tea", image: cappuccino, tag: "" },
  { name: "Earl Grey Tea", price: "₹160", category: "Coffee & Tea", image: cappuccino, tag: "" },
  { name: "Chicken Popcorn", price: "₹320", category: "Starters", image: starters, tag: "Popular" },
  { name: "Nachos with Salsa", price: "₹280", category: "Starters", image: starters, tag: "" },
  { name: "Hummus with Pita", price: "₹260", category: "Starters", image: starters, tag: "" },
  { name: "Cheese Rolls", price: "₹240", category: "Starters", image: starters, tag: "Veg" },
  { name: "Margherita Pizza", price: "₹380", category: "Pizza", image: pizza, tag: "Bestseller" },
  { name: "Peri Peri Chicken", price: "₹450", category: "Pizza", image: pizza, tag: "Spicy" },
  { name: "Mediterranean Veg", price: "₹420", category: "Pizza", image: pizza, tag: "Veg" },
  { name: "Alfredo Pasta", price: "₹360", category: "Pasta & Mains", image: pasta, tag: "Bestseller" },
  { name: "Arrabiata Pasta", price: "₹340", category: "Pasta & Mains", image: pasta, tag: "Spicy" },
  { name: "Stuffed Chicken Breast", price: "₹520", category: "Pasta & Mains", image: pasta, tag: "Chef's Special" },
  { name: "Cottage Cheese Steak", price: "₹440", category: "Pasta & Mains", image: pasta, tag: "Veg" },
  { name: "Kiwi Punch", price: "₹220", category: "Mocktails", image: mocktail, tag: "Popular" },
  { name: "Tangy Strawberry", price: "₹240", category: "Mocktails", image: mocktail, tag: "" },
  { name: "Virgin Cucumber Martini", price: "₹260", category: "Mocktails", image: mocktail, tag: "" },
  { name: "Fresh Lemon Soda", price: "₹140", category: "Mocktails", image: mocktail, tag: "" },
  { name: "Club Sandwich", price: "₹320", category: "Sandwiches", image: sandwich, tag: "Popular" },
  { name: "Grilled Chicken Sandwich", price: "₹350", category: "Sandwiches", image: sandwich, tag: "" },
  { name: "Paneer Tikka Sandwich", price: "₹300", category: "Sandwiches", image: sandwich, tag: "Veg" },
  { name: "Chocolate Mousse", price: "₹280", category: "Desserts", image: dessert, tag: "Bestseller" },
  { name: "Tiramisu", price: "₹320", category: "Desserts", image: dessert, tag: "" },
  { name: "Berry Cheesecake", price: "₹340", category: "Desserts", image: dessert, tag: "Popular" },
];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Taste the Best</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              <BlurText text="Our Menu" />
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Continental flavors with a touch of Indian warmth. From artisan coffees to wood-fired pizzas,
              every dish is crafted with passion.
            </p>
          </div>
        </FadeIn>

        {/* Category Filter */}
        <FadeIn delay={200}>
          <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full font-body text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card text-muted-foreground hover:bg-primary/10 border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <FadeIn key={item.name} delay={i * 60} direction="up">
              <div className="glass-card overflow-hidden group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {item.tag && (
                    <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{item.name}</h3>
                    <p className="font-body text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <span className="font-display text-xl font-bold text-primary">{item.price}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
