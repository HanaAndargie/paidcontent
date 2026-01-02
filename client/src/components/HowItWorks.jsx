const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Create Your Profile",
      text: "Set up your creator profile, add your bio, and showcase what makes you unique.",
    },
    {
      id: "02",
      title: "Share Your Content",
      text: "Upload exclusive videos, posts, and media for your subscribers to enjoy.",
    },
    {
      id: "03",
      title: "Earn from Subscriptions",
      text: "Build recurring revenue as your audience grows and engages with your work.",
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Process</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">How it Works</h2>
        </div>

        {/* Mobile: Stacked */}
        <div className="md:hidden space-y-8">
          {steps.map((step) => (
            <div key={step.id} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-dark flex items-center justify-center">
                <span className="text-surface-dark-foreground text-sm font-medium">{step.id}</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-medium text-foreground text-lg mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Horizontal */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="w-12 h-12 rounded-full bg-surface-dark flex items-center justify-center mb-6">
                <span className="text-surface-dark-foreground text-sm font-medium">{step.id}</span>
              </div>
              <h3 className="font-medium text-foreground text-xl mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
