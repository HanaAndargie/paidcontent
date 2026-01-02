export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Beta Squad",
      date: "August 2025",
      text: "CreatorHub has revolutionized my business. I'm now able to connect with my audience on a deeper level and generate a consistent income from my work.",
    },
    {
      name: "Sidemen",
      date: "July 2025",
      text: "The platform is incredibly user-friendly and the support team is always there to help. I highly recommend CreatorHub to any creator.",
    },
    {
      name: "MrBeast",
      date: "March 2025",
      text: "CreatorHub has revolutionized my business. I'm now able to connect with my audience on a deeper level and generate a consistent income from my work.",
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">What Creators Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center">
                  <span className="text-foreground font-medium text-lg">{testimonial.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="text-foreground font-medium">{testimonial.name}</h3>
                  <p className="text-muted-foreground text-sm">{testimonial.date}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-accent" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
