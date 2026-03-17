import { useState } from "react";
import FadeIn from "../animations/FadeIn";
import BlurText from "../animations/BlurText";

const ReserveSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="reserve" className="section-padding bg-muted/30 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Book Your Spot</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              <BlurText text="Reserve a Table" />
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Secure your perfect spot at Lé Vantage. Weekend evenings and sunset hours fill up fast —
              we recommend booking in advance!
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          {submitted ? (
            <div className="glass-card p-12 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Reservation Confirmed!</h3>
              <p className="font-body text-muted-foreground">
                Thank you, {formData.name}! We'll see you on {formData.date} at {formData.time}.
                A confirmation will be sent to {formData.email}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@email.com"
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 91211 91782"
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Number of Guests *</label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, "10+"].map((n) => (
                      <option key={n} value={n}>{n} {Number(n) === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Date *</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Time *</label>
                  <select
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  >
                    <option value="">Select time</option>
                    {["11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
                      "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
                      "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM", "11:00 PM"
                    ].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Occasion</label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  >
                    <option value="">Select occasion (optional)</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="date">Date Night</option>
                    <option value="business">Business Meeting</option>
                    <option value="casual">Casual Dining</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="font-body text-sm font-medium text-foreground mb-2 block">Special Requests</label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any dietary requirements, seating preferences, or special requests..."
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-8 bg-primary text-primary-foreground py-4 rounded-full font-body text-base font-medium tracking-wide hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Confirm Reservation
              </button>
              <p className="font-body text-xs text-muted-foreground text-center mt-4">
                Open daily 11:00 AM – 11:30 PM &nbsp;•&nbsp; Call us at +91 9121191782
              </p>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
};

export default ReserveSection;
