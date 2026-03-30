import { Link } from "react-router-dom";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  ShieldCheck,
  CreditCard,
  Truck,
  Headphones,
} from "lucide-react";

import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const companyLinks = [
    { label: "About Us", to: "/about" },
    { label: "Careers", to: "/careers" },
    { label: "Partner With Us", to: "/partner" },
    { label: "Blog", to: "/blog" },
    { label: "Press", to: "/press" },
  ];

  const supportLinks = [
    { label: "Contact Us", to: "/contact" },
    { label: "FAQs", to: "/faqs" },
    { label: "Help Center", to: "/help" },
    { label: "Track Order", to: "/track" },
    { label: "Return Policy", to: "/returns" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", to: "/privacy" },
    { label: "Terms of Service", to: "/terms" },
    { label: "Security", to: "/security" },
    { label: "Cookie Policy", to: "/cookies" },
  ];

  const highlights = [
    { icon: Truck, label: "10-Min Delivery" },
    { icon: ShieldCheck, label: "Secure Payments" },
    { icon: CreditCard, label: "Easy Returns" },
    { icon: Headphones, label: "24/7 Support" },
  ];

  return (
    <footer className="mt-16 border-t border-border/50">
      {/* Highlights Bar */}
      <div className="bg-primary/5 border-b border-border/30">
        <div className="container py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-card/50 backdrop-blur-sm">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-3 space-y-5">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl btn-primary-gradient flex items-center justify-center text-primary-foreground font-display font-bold text-xl">
                  G
                </div>
                <span className="font-display font-bold text-2xl">
                  Grocer<span className="gradient-text">Ease</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Fresh groceries delivered to your doorstep in minutes. Quality
                products, unbeatable prices, and lightning-fast delivery.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a
                  href="mailto:support@grocerease.com"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary/70" />
                  support@grocerease.com
                </a>
                <a
                  href="tel:+911800123456"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary/70" />
                  1800-123-456
                </a>
                <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary/70 shrink-0" />
                  Mumbai, Maharashtra, India
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-2 pt-1">
                {[
                  { icon: FaFacebook, href: "#" },
                  { icon: FaTwitter, href: "#" },
                  { icon: FaInstagram, href: "#" },
                  { icon: FaYoutube, href: "#" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="w-9 h-9 rounded-xl bg-muted/60 hover:bg-primary/10 hover:text-primary flex items-center justify-center text-muted-foreground transition-all duration-300"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground mb-4">
                Support
              </h4>
              <ul className="space-y-2.5">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-3">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground mb-4">
                Stay Updated
              </h4>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Subscribe to get exclusive deals, new arrivals, and seasonal
                offers straight to your inbox.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-muted/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
                <button className="shrink-0 w-10 h-10 rounded-xl btn-primary-gradient flex items-center justify-center">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-foreground/3 border-t border-border/30">
        <div className="container py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} GrocerEase. All rights reserved.
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>🔒 Secure Checkout</span>
              <span className="w-px h-3 bg-border" />
              <span>💳 Visa / Mastercard / UPI</span>
              <span className="w-px h-3 bg-border" />
              <span>🇮🇳 Made in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
