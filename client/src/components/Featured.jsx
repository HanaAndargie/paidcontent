"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

const creators = [
  {
    name: "Sidemen",
    desc: "Group games and competitive contests",
    img: "https://i.redd.it/stats-for-the-sidemen-vs-40-youtubers-ultimate-hide-seek-v0-jr9zmdzw5cbc1.png?width=1920&format=png&auto=webp&s=99ff1d6576ff45c4d65e191e668aa982094e49c8",
  },
  {
    name: "MrBeast",
    desc: "Epic challenges and philanthropy.",
    img: "https://lopezdoriga.com/wp-content/uploads/2025/06/mrbeast.jpg",
  },
  {
    name: "Beta Squad",
    desc: "Hilarious group challenges and pranks.",
    img: "https://i.pinimg.com/736x/7b/fd/4a/7bfd4a5541d4b5644e50998cd7594328.jpg",
  },
  {
    name: "Niko Omilana",
    desc: "Creative pranks and social experiments.",
    img: "https://champions-speakers.co.uk/sites/default/files/2023-05/niko_omilana_1.jpg",
  },
]

export default function FeaturedCreators() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % creators.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = Math.abs(offset.x) * velocity.x
    if (swipe < -10000) setCurrentIndex((prev) => (prev + 1) % creators.length)
    else if (swipe > 10000) setCurrentIndex((prev) => (prev - 1 + creators.length) % creators.length)
  }

  return (
    <section className="py-20 lg:py-28 bg-muted">
      <div className="max-w-screen mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4 mb-12">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">Featured Creators</h2>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Explore top creators building communities and sharing their passion.</p>
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative overflow-hidden">
          <motion.div
            className="flex gap-4"
            drag="x"
            dragConstraints={{ left: -((creators.length - 1) * 280), right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            animate={{ x: -(currentIndex * 280) }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {creators.map((creator, i) => (
              <div key={i} className="w-[260px] flex-shrink-0 group">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface mb-4">
                  <img
                    src={creator.img || "/placeholder.svg"}
                    alt={creator.name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="font-medium text-foreground text-lg text-center">{creator.name}</h3>
              </div>
            ))}
          </motion.div>

          <div className="flex justify-center gap-2 mt-8">
            {creators.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "bg-foreground w-6" : "bg-border w-1.5"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid with Scroll Animation */}
        <div className="hidden md:block overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            }}
          >
            {[...creators, ...creators].map((creator, i) => (
              <div key={i} className="w-[300px] lg:w-[350px] flex-shrink-0 group">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface mb-4">
                  <img
                    src={creator.img || "/placeholder.svg"}
                    alt={creator.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-medium text-foreground text-lg">{creator.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{creator.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
