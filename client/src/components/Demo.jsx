import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

// NavBar Component
const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center py-4 bg-black text-white px-4 md:px-6 lg:px-10 relative">
      <span className='flex gap-2 items-center'>
        <span className='rounded-full bg-purple-900 w-8 h-8 flex items-center justify-center text-xs font-bold'>CH</span>
        <span className='font-semibold'>CreatorHub</span>
      </span>
      
      {/* Desktop Menu */}
      <span className='hidden md:flex gap-6 lg:gap-8 text-sm lg:text-base'>
        <span className='cursor-pointer hover:text-purple-400 transition-colors'>Features</span>
        <span className='cursor-pointer hover:text-purple-400 transition-colors'>Creators</span>
        <span className='cursor-pointer hover:text-purple-400 transition-colors'>Pricing</span>
        <span className='cursor-pointer hover:text-purple-400 transition-colors'>Resources</span>
      </span>
      
      {/* Desktop Auth Buttons */}
      <span className='hidden md:flex gap-4 lg:gap-6 text-sm'>
        <span className='rounded bg-[#4913ec]/20 px-4 py-1.5 cursor-pointer hover:bg-[#4913ec]/30 transition-colors'>Log in</span>
        <span className='rounded bg-[#4913ec] px-4 py-1.5 cursor-pointer hover:bg-[#3d0fc7] transition-colors'>Sign up</span>
      </span>

      {/* Mobile Menu Button */}
      <button 
        className='md:hidden p-2'
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='absolute top-full left-0 right-0 bg-black border-t border-gray-800 md:hidden z-50'>
          <div className='flex flex-col p-4 space-y-4'>
            <span className='cursor-pointer hover:text-purple-400 transition-colors'>Features</span>
            <span className='cursor-pointer hover:text-purple-400 transition-colors'>Creators</span>
            <span className='cursor-pointer hover:text-purple-400 transition-colors'>Pricing</span>
            <span className='cursor-pointer hover:text-purple-400 transition-colors'>Resources</span>
            <div className='flex flex-col gap-3 pt-4 border-t border-gray-800'>
              <span className='rounded bg-[#4913ec]/20 px-4 py-2 text-center cursor-pointer'>Log in</span>
              <span className='rounded bg-[#4913ec] px-4 py-2 text-center cursor-pointer'>Sign up</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

// FeaturedCreators Component
const FeaturedCreators = () => {
  const creators = [
    {
      name: "Olivia's Culinary Journey",
      desc: "Delicious recipes and cooking tips.",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Sarah's Photography",
      desc: "Capturing moments, creating memories.",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Mark's Podcast",
      desc: "Sharing stories, building community.",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Emily's Design Studio",
      desc: "Crafting beautiful designs, inspiring others.",
      img: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="bg-[#281c4b] text-white py-8 md:py-12 mt-8 md:mt-12 rounded-lg overflow-hidden mx-4 md:mx-6 lg:mx-10">
      <div className="text-center mb-6 md:mb-10 px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Featured Creators</h2>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          Discover top creators and their inspiring content.
        </p>
      </div>
      
      {/* Mobile: Stack cards */}
      <div className="md:hidden px-4 space-y-4">
        {creators.map((creator, i) => (
          <div key={i} className="bg-[#1c1430] p-6 rounded-2xl shadow-md">
            <img src={creator.img} alt={creator.name} className="w-full h-40 rounded-xl mb-4 object-cover" />
            <h3 className="font-semibold text-lg">{creator.name}</h3>
            <p className="text-gray-400 text-sm mt-1">{creator.desc}</p>
            <a href="#" className="text-purple-400 text-sm font-medium mt-3 inline-block hover:underline">
              View Profile
            </a>
          </div>
        ))}
      </div>

      {/* Desktop: Scrolling animation */}
      <div className="hidden md:flex gap-6 overflow-hidden">
        <div className="flex gap-6 animate-scroll">
          {[...creators, ...creators].map((creator, i) => (
            <div key={i} className="bg-[#1c1430] p-6 rounded-2xl w-64 flex-shrink-0 shadow-md">
              <img src={creator.img} alt={creator.name} className="w-full h-40 rounded-xl mb-4 object-cover" />
              <h3 className="font-semibold text-lg">{creator.name}</h3>
              <p className="text-gray-400 text-sm mt-1">{creator.desc}</p>
              <a href="#" className="text-purple-400 text-sm font-medium mt-3 inline-block hover:underline">
                View Profile
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// HowItWorks Component
const HowItWorks = () => {
  const steps = [
    { id: 1, title: "Create Your Profile", text: "Set up your creator profile and showcase your work." },
    { id: 2, title: "Share Your Content", text: "Upload your content and engage with your audience." },
    { id: 3, title: "Earn from Subscriptions", text: "Receive recurring payments from your subscribers." },
  ];

  return (
    <section className="relative bg-[#0f0b1a] text-white py-12 md:py-16 lg:py-24 px-4 md:px-8 flex flex-col items-center">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 lg:mb-16">How it Works</h2>
      
      {/* Mobile: Simple stacked cards */}
      <div className="md:hidden space-y-6 w-full max-w-md">
        {steps.map((step) => (
          <div key={step.id} className="bg-[#1c1530] p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 text-white font-bold text-sm">
                {step.id}
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
            </div>
            <p className="text-gray-300 text-sm">{step.text}</p>
          </div>
        ))}
      </div>

      {/* Desktop: Timeline layout */}
      <div className="hidden md:block w-full max-w-5xl relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-700 to-purple-400 transform -translate-x-1/2" />
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`relative flex items-center justify-between mb-20 ${
              index % 2 === 0 ? "flex-row" : "flex-row-reverse"
            }`}
          >
            <div className="w-5/12 bg-[#1c1530] p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-300 text-sm">{step.text}</p>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 text-white font-bold absolute left-1/2 transform -translate-x-1/2">
              {step.id}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// PricingSection Component
const PricingSection = () => {
  const plans = [
    {
      name: "Basic",
      price: 0,
      button: "Get Started",
      features: ["250 MB Content", "Basic Analytics", "Community Support"],
      highlighted: false,
    },
    {
      name: "Pro",
      price: 19,
      button: "Upgrade",
      features: ["1.5 TB Content", "Advanced Analytics", "Priority Support", "Custom Branding"],
      highlighted: true,
    },
    {
      name: "Premium",
      price: 49,
      button: "Upgrade",
      features: ["4.5 TB Content", "Everything in Pro", "Dedicated Account Manager", "Exclusive Features", "Early Access"],
      highlighted: false,
    },
  ];

  return (
    <div className="bg-[#0f0b1b] text-white py-12 md:py-16 lg:py-20 px-4">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-8 md:mb-12">Flexible Pricing</h2>
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 md:p-8 w-full md:w-1/3 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2 ${
              plan.highlighted ? "bg-[#5b4bff] md:scale-105" : "bg-[#1c1530]"
            }`}
          >
            <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
            <p className="text-4xl md:text-5xl font-bold">
              ${plan.price}
              <span className="text-base md:text-lg font-normal text-gray-300">/month</span>
            </p>
            <button
              className={`mt-6 w-full py-2.5 rounded-lg font-medium transition-colors ${
                plan.highlighted
                  ? "bg-white text-[#5b4bff] hover:bg-gray-100"
                  : "bg-[#2b2050] text-purple-400 hover:bg-[#372764]"
              }`}
            >
              {plan.button}
            </button>
            <ul className="mt-6 space-y-3 text-sm text-gray-300 text-left">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-2">
                  <span className="text-purple-400">✔</span> {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// TestimonialSection Component
const TestimonialSection = () => {
  const testimonials = [
    {
      name: "Beta Squad",
      date: "August 15, 2025",
      rating: 5,
      text: "CreatorHub has revolutionized my business. I'm now able to connect with my audience on a deeper level and generate a consistent income from my work."
    },
    {
      name: "Sidemen",
      date: "July 22, 2025",
      rating: 5,
      text: "The platform is incredibly user-friendly and the support team is always there to help. I highly recommend CreatorHub to any creator."
    },
    {
      name: "MrBeast",
      date: "March 28, 2025",
      rating: 5,
      text: "CreatorHub has revolutionized my business. I'm now able to connect with my audience on a deeper level and generate a consistent income from my work."
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f0b1a] px-4 md:px-6 py-12 md:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-10 md:mb-16">
          What Our Creators Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-900/40 to-purple-900/20 backdrop-blur-sm border border-indigo-500/20 rounded-2xl p-6 md:p-8 hover:border-indigo-500/40 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-400 rounded-full"></div>
                <div>
                  <h3 className="text-white font-semibold text-base md:text-lg">{testimonial.name}</h3>
                  <p className="text-gray-400 text-xs md:text-sm">{testimonial.date}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 md:w-5 md:h-5 fill-purple-500" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  const links = [
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Privacy Policy', href: '#' }
  ];

  return (
    <footer className="bg-[#0f0b1a] py-8 md:py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <nav className="flex flex-wrap justify-center gap-4 md:gap-8 mb-6 md:mb-8">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-gray-400 hover:text-white transition-colors duration-200 text-xs md:text-sm"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className="flex justify-center gap-6 mb-6 md:mb-8">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
        </div>
        <p className="text-center text-gray-500 text-xs md:text-sm">
          © {new Date().getFullYear()} CreatorHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// Homepage Component
const Homepage = () => {
  return (
    <>
      <NavBar />
      
      {/* Hero Section */}
      <div className="flex items-center justify-center min-h-[70vh] md:min-h-[80vh] px-4 md:px-8 lg:px-16">
        <div className="pt-8 md:pt-12 lg:pt-18 text-center lg:text-left max-w-7xl w-full">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            Monetize Your
            <span className="text-purple-800"><br />Passion</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg mt-6 md:mt-8 text-gray-500 max-w-2xl mx-auto lg:mx-0">
            Turn your creativity into a sustainable income. CreatorHub empowers you to connect with your audience and earn from your content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-8 mt-6 md:mt-8 justify-center lg:justify-start">
            <button className="h-12 px-6 bg-[#4913ec] rounded text-white font-medium hover:bg-[#3d0fc7] transition-colors">
              Start creating
            </button>
            <button className="h-12 px-6 bg-[#4913ec]/20 rounded font-medium hover:bg-[#4913ec]/30 transition-colors">
              Explore creators
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="flex flex-col items-center mt-12 md:mt-20 lg:mt-28 pb-12 md:pb-20 lg:pb-28 px-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">
          Trusted By Thousands of Creators
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-10 w-full max-w-6xl">
          <div className="flex flex-col gap-2 bg-[#150b34] p-6 md:p-8 rounded-xl text-center">
            <span className="text-gray-400 text-sm md:text-base">Subscribers</span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold">1M+</span>
          </div>
          <div className="flex flex-col gap-2 bg-[#150b34] p-6 md:p-8 rounded-xl text-center">
            <span className="text-gray-400 text-sm md:text-base">Creator Earnings</span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold">$10M+</span>
          </div>
          <div className="flex flex-col gap-2 bg-[#150b34] p-6 md:p-8 rounded-xl text-center sm:col-span-2 lg:col-span-1">
            <span className="text-gray-400 text-sm md:text-base">Creators</span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold">10K+</span>
          </div>
        </div>
      </div>

      <FeaturedCreators />
      <HowItWorks />
      <PricingSection />
      <TestimonialSection />
      <Footer />

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 25s linear infinite;
        }
      `}</style>
    </>
  );
};

export default Homepage;
