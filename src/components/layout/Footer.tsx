import PrismSignature from "./PrismSignature";
import { PTI_BRAND } from "@/lib/brand";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PHONE_NUMBER,
  PHONE_NUMBER_TEL,
  PODCAST_INTERVIEW_PATH,
  PRACTICE_SALE_CHECKLIST_PATH,
} from "@/lib/constants";
import {
  SITE_CONTACT_EMAIL,
  BUSINESS_ADDRESS,
  BUSINESS_ADDRESS_LABEL,
} from "@/lib/siteMetadata";
import { CookiePreferencesButton } from "@/components/privacy/CookiePreferencesButton";

const exploreLinks = [
  { name: "About Us", path: "/about" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Client Stories", path: "/case-studies" },
  { name: "Gallery", path: "/gallery" },
  { name: "Events", path: "/events" },
  { name: "Blog", path: "/blog" },
  { name: "FAQ", path: "/faq" },
  { name: "Resources", path: "/resources" },
  { name: "What's My Practice Worth?", path: "/resources/how-much-is-my-dental-practice-worth" },
  { name: "Transitions Handbook", path: "/resources/dental-practice-transitions-handbook" },
  { name: "Handbook, 2nd Edition", path: "/resources/second-book" },
  { name: "Podcast Interview", path: PODCAST_INTERVIEW_PATH },
  { name: "Sale Readiness Checklist", path: PRACTICE_SALE_CHECKLIST_PATH },
  { name: "Locations", path: "/locations" },
];

const serviceLinks = [
  { name: "Services at a Glance", path: "/services" },
  { name: "Opinion of Value", path: "/services/value" },
  { name: "Selling a Practice", path: "/services/selling" },
  { name: "Selling to a DSO", path: "/services/selling-to-a-dso" },
  { name: "Buying a Practice", path: "/services/buying" },
  { name: "Associateships / Buying In", path: "/services/associateships" },
  { name: "Partnerships", path: "/services/partnerships" },
];

const linkClass =
  "inline-flex min-h-11 items-center rounded-sm text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06243f]";
const headingClass =
  "mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/75";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-primary bg-[#06243f] text-white print:hidden">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Practice Transitions Institute home"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06243f]"
            >
              <span className="block w-56 max-w-full overflow-hidden rounded-lg bg-white p-3">
                <Image
                  src={PTI_BRAND.horizontal}
                  alt="Practice Transitions Institute logo"
                  width={883}
                  height={221}
                  className="h-auto w-full object-contain"
                  sizes="200px"
                />
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Your trusted partner in dental practice transitions — expert
              guidance, personalized support, and proven strategies. Serving
              dentists across the United States.
            </p>
            <Button
              asChild
              variant="secondary"
              className="mt-6 !bg-white text-primary hover:!bg-white/90"
            >
              <Link href="/contact" className="inline-flex items-center gap-2">
                Book a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className={headingClass}>Explore</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-1">
              {exploreLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className={headingClass}>Our Services</h2>
            <ul className="space-y-1">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={headingClass}>Get in Touch</h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <Phone className="mt-3.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <a href={`tel:${PHONE_NUMBER_TEL}`} className={linkClass}>
                  {PHONE_NUMBER}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-3.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span className="min-w-0">
                  <a
                    href={`mailto:${SITE_CONTACT_EMAIL}`}
                    className={`${linkClass} break-words`}
                  >
                    {SITE_CONTACT_EMAIL}
                  </a>
                  <span className="block text-xs text-white/70">
                    Established PTI client inbox
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span className="text-sm not-italic leading-relaxed text-white/80">
                  <span className="block font-medium">{BUSINESS_ADDRESS_LABEL}</span>
                  {BUSINESS_ADDRESS.streetAddress}
                  <br />
                  {BUSINESS_ADDRESS.addressLocality},{" "}
                  {BUSINESS_ADDRESS.addressRegion} {BUSINESS_ADDRESS.postalCode}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="order-2 text-center text-xs text-white/70 sm:order-1 sm:text-left">
            &copy; {currentYear} Practice Transitions Institute. All rights
            reserved.
          </p>
          <div className="order-1 flex min-w-0 w-full max-w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:order-2 sm:w-auto sm:justify-end">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-11 items-center text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06243f]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="inline-flex min-h-11 items-center text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06243f]"
            >
              Terms of Service
            </Link>
            <CookiePreferencesButton />
          </div>
        </div>
        <PrismSignature />
      </div>
    </footer>
  );
};

export default Footer;
