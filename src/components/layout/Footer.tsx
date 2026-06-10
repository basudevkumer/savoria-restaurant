import Link from "next/link";
import { ChefHat, Phone, Mail, MapPin, Clock, Share2 } from "lucide-react";
import { SITE_CONFIG, OPENING_HOURS } from "@/constants";
import { FooterNewsletter } from "./FooterNewsletter";

/* Use text labels since this lucide version lacks brand icons */
const SOCIAL_LINKS = [
  { label: "IG",  href: SITE_CONFIG.social.instagram, name: "Instagram" },
  { label: "FB",  href: SITE_CONFIG.social.facebook,  name: "Facebook"  },
  { label: "TW",  href: SITE_CONFIG.social.twitter,   name: "Twitter"   },
  { label: "YT",  href: "https://youtube.com",        name: "YouTube"   },
];

const QUICK_LINKS = [
  { label: "Our Story",      href: "/about"       },
  { label: "Menu",           href: "/menu"        },
  { label: "Gallery",        href: "/gallery"     },
  { label: "Reservations",   href: "/reservation" },
  { label: "Private Dining", href: "/contact"     },
  { label: "Contact",        href: "/contact"     },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0B08] text-[#C8B99A]" aria-label="Site footer">

      {/* NEWSLETTER STRIP */}
      <div className="border-b border-[#2A2218]">
        <div className="container-custom py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="label-gold !text-[#C9A96E]">Stay in the Know</p>
              <h3 className="heading-sm !text-[#F5EFE6] mt-1">
                Subscribe for Seasonal Menus &amp; Events
              </h3>
            </div>
            <FooterNewsletter />
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group" aria-label="Savoria home">
              <span className="w-10 h-10 rounded-full bg-[#C9A96E] flex items-center justify-center text-[#1A1208] transition-transform duration-300 group-hover:scale-110">
                <ChefHat size={20} strokeWidth={1.75} />
              </span>
              <span style={{ fontFamily: "var(--font-display)" }} className="text-[1.75rem] font-light tracking-wide text-[#F5EFE6]">
                Savoria
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#8A7A66] mb-6 max-w-xs" style={{ fontFamily: "var(--font-body)" }}>
              Where every meal is a journey of flavors, crafted with passion and served with love since 2019.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, name }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                  className="w-9 h-9 rounded-full border border-[#2A2218] flex items-center justify-center text-[#5A4F42] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-200 text-[0.6rem] font-bold tracking-wider"
                  style={{ fontFamily: "var(--font-body)" }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="caption !text-[#C9A96E] mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}
                    className="flex items-center gap-2 text-[#8A7A66] hover:text-[#C9A96E] transition-colors duration-200 group"
                    style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem" }}>
                    <span className="w-3 h-px bg-[#3D3228] group-hover:bg-[#C9A96E] group-hover:w-4 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="caption !text-[#C9A96E] mb-5 flex items-center gap-2">
              <Clock size={13} /> Opening Hours
            </h4>
            <ul className="space-y-2.5">
              {OPENING_HOURS.slice(0, 5).map((h) => (
                <li key={h.day} className="flex items-center justify-between gap-2">
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.8125rem" }} className="text-[#8A7A66]">{h.day}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.8125rem" }} className="text-[#C8B99A] tabular-nums">
                    {h.hours.split("–")[0].trim()}
                  </span>
                </li>
              ))}
              <li className="pt-1 border-t border-[#1E1A15]">
                <Link href="/contact" style={{ fontFamily: "var(--font-body)", fontSize: "0.8125rem" }} className="text-[#C9A96E] hover:underline">
                  Full schedule →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="caption !text-[#C9A96E] mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-start gap-3 group">
                  <span className="w-8 h-8 rounded-full border border-[#2A2218] flex items-center justify-center text-[#5A4F42] group-hover:border-[#C9A96E] group-hover:text-[#C9A96E] transition-all duration-200 shrink-0 mt-0.5">
                    <Phone size={13} />
                  </span>
                  <div>
                    <p className="text-[0.65rem] tracking-widest uppercase text-[#3D3228] mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Reservations</p>
                    <p className="text-xs text-[#C8B99A] group-hover:text-[#C9A96E] transition-colors" style={{ fontFamily: "var(--font-body)" }}>{SITE_CONFIG.phone}</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-start gap-3 group">
                  <span className="w-8 h-8 rounded-full border border-[#2A2218] flex items-center justify-center text-[#5A4F42] group-hover:border-[#C9A96E] group-hover:text-[#C9A96E] transition-all duration-200 shrink-0 mt-0.5">
                    <Mail size={13} />
                  </span>
                  <div>
                    <p className="text-[0.65rem] tracking-widest uppercase text-[#3D3228] mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Email</p>
                    <p className="text-xs text-[#C8B99A] group-hover:text-[#C9A96E] transition-colors" style={{ fontFamily: "var(--font-body)" }}>{SITE_CONFIG.email}</p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full border border-[#2A2218] flex items-center justify-center text-[#5A4F42] shrink-0 mt-0.5">
                  <MapPin size={13} />
                </span>
                <div>
                  <p className="text-[0.65rem] tracking-widest uppercase text-[#3D3228] mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Address</p>
                  <p className="text-xs text-[#8A7A66] leading-snug" style={{ fontFamily: "var(--font-body)" }}>{SITE_CONFIG.address}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#1E1A15]">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="caption !text-[#3D3228] text-center">
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <Link key={item} href="#" className="caption !text-[#3D3228] hover:!text-[#C9A96E] transition-colors duration-200">
                {item}
              </Link>
            ))}
          </div>
          <p className="caption !text-[#3D3228]">
            Crafted with <span className="text-[#C9A96E]">♥</span> in New York
          </p>
        </div>
      </div>
    </footer>
  );
}
