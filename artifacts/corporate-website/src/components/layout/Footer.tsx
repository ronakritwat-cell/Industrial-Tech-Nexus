import { Link } from "wouter";
import { Microscope, MapPin, Phone, Mail, Facebook, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t-[6px] border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 group inline-flex">
              <div className="w-10 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center">
                <Microscope size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl leading-tight">InstruTech</span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Leading provider of industrial and scientific instruments. Delivering precision, reliability, and unparalleled service since 2005.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-0.5 after:bg-accent">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "About Company", path: "/about" },
                { name: "All Products", path: "/products" },
                { name: "Our Services", path: "/services" },
                { name: "News & Activities", path: "/activity" },
                { name: "Request Quotation", path: "/quotation" }
              ].map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="text-primary-foreground/70 hover:text-white transition-colors hover:pl-2 flex items-center gap-2">
                    <span className="text-accent text-xs">▸</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-0.5 after:bg-accent">
              Categories
            </h3>
            <ul className="space-y-3">
              {[
                "Laboratory Equipment",
                "Analytical Instruments",
                "Environmental Monitoring",
                "Industrial Measurement"
              ].map((cat) => (
                <li key={cat}>
                  <Link href={`/products?categoryId=${cat.toLowerCase().replace(/\s+/g, '-')}`} className="text-primary-foreground/70 hover:text-white transition-colors flex items-center gap-2">
                    <span className="text-accent text-xs">▸</span> {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-1/2 after:h-0.5 after:bg-accent">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-primary-foreground/70">
                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                <span className="text-sm">123 Industrial Estate, Tech Park Road, Bangkok 10900, Thailand</span>
              </li>
              <li className="flex gap-3 text-primary-foreground/70">
                <Phone size={20} className="text-accent shrink-0" />
                <span className="text-sm">+66 2 123 4567</span>
              </li>
              <li className="flex gap-3 text-primary-foreground/70">
                <Mail size={20} className="text-accent shrink-0" />
                <span className="text-sm">sales@instrutech.co.th</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-primary-foreground/50 text-sm">
          <p>© {new Date().getFullYear()} InstruTech Co., Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
