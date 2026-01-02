import { FaXTwitter, FaFacebook, FaInstagram } from "react-icons/fa6"

export default function Footer() {
  const links = [
    { name: "About", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Privacy", href: "#" },
  ]

  return (
    <footer className="bg-surface-dark text-surface-dark-foreground py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-surface-dark-foreground rounded-full flex items-center justify-center">
              <span className="text-surface-dark text-xs font-semibold">C</span>
            </div>
            <span className="font-serif text-xl">CreatorHub</span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-6">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-surface-dark-foreground/60 hover:text-surface-dark-foreground transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-8 border-t border-surface-dark-foreground/10">
          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="#"
              className="text-surface-dark-foreground/60 hover:text-surface-dark-foreground transition-colors"
              aria-label="Twitter"
            >
              <FaXTwitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-surface-dark-foreground/60 hover:text-surface-dark-foreground transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-surface-dark-foreground/60 hover:text-surface-dark-foreground transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-surface-dark-foreground/40 text-sm">
            © {new Date().getFullYear()} CreatorHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
