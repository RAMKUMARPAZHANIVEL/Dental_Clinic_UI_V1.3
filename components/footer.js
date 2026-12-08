import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { practiceInfo } from "../app/utils/config";

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/share/1DReBznFac/",
    label: `${practiceInfo.name} on Facebook`,
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/divi24www",
    label: `${practiceInfo.name} on X`,
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/phoenxdental_chitlapakkam/",
    label: `${practiceInfo.name} on Instagram`,
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/divya-subramanyam-dr-divya-s-divya-reddy-968411172/",
    label: "Dr. Divya S on LinkedIn",
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Team", href: "/team" },
  { name: "Contact", href: "/contact" },
  { name: "Areas We Serve", href: "/areas-we-serve" },
  { name: "How to Choose a Dentist", href: "/how-to-choose-a-dentist" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">

        {/* Brand */}
        <div className="md:col-span-1">
          <p className="text-xl font-semibold text-pink-500 mb-4 [font-family:var(--font-heading)]">
            {practiceInfo.tagline}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Gentle, advanced, and affordable dental care for confident smiles.
          </p>
          <div className="flex text-gray-600">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] hover:text-pink-500 transition"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="md:col-span-1">
          <h2 className="font-semibold mb-4">Clinic</h2>
          <ul className="text-sm text-gray-600">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block py-3 hover:text-primary transition">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services quick links */}
        <div className="md:col-span-1">
          <h2 className="font-semibold mb-4">Services</h2>
          <ul className="text-sm text-gray-600">
            <li><Link href="/services/preventive-dentistry" className="block py-3 hover:text-primary transition">Preventive Dentistry</Link></li>
            <li><Link href="/services/cosmetic-dentistry" className="block py-3 hover:text-primary transition">Cosmetic Dentistry</Link></li>
            <li><Link href="/services/orthodontics" className="block py-3 hover:text-primary transition">Orthodontics</Link></li>
            <li><Link href="/services/root-canal-treatment" className="block py-3 hover:text-primary transition">Root Canal Treatment</Link></li>
            <li><Link href="/services" className="block py-3 hover:text-primary transition font-medium">View all treatments →</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-semibold mb-4">Contact Us</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex gap-2">
              <FiMapPin className="text-pink-500 mt-0.5 shrink-0" />
              <span>{practiceInfo.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiPhone className="text-pink-500 shrink-0" />
              <a href={`tel:${practiceInfo.phone.replace(/\s/g, "")}`} className="hover:text-primary transition">
                {practiceInfo.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FiMail className="text-pink-500 shrink-0" />
              <a href={`mailto:${practiceInfo.email}`} className="hover:text-primary transition">
                {practiceInfo.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {practiceInfo.name}. All rights reserved.</p>
          <div className="flex space-x-6 mt-2 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-pink-500 transition">Privacy Policy</Link>
            <Link href="/terms-of-use" className="hover:text-pink-500 transition">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
