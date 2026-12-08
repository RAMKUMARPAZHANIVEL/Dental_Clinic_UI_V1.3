import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import JsonLd from "../../components/seo/JsonLd";
import { absoluteUrl, practiceInfo } from "../utils/config";
import { pageMetadata } from "../utils/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | Phoenix Dental Care",
  description:
    "How Dr. Divya's Phoenix Dental Care collects, uses and protects the information you share when you use this website or contact the clinic.",
  path: "/privacy-policy",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: absoluteUrl("/privacy-policy") },
  ],
};

const sections = [
  {
    heading: "Information we collect",
    text: "When you fill in the contact form or send a message via WhatsApp, you share your name, phone number, and optionally your email address and a note about the treatment you are looking for. We do not collect any other personal information automatically through this website.",
  },
  {
    heading: "How we use your information",
    text: "We use the details you share only to respond to your appointment request or enquiry. We do not use them for marketing or pass them to any third party, except where your message is delivered through WhatsApp (which is operated by Meta Platforms, Inc. and is subject to WhatsApp's own privacy policy).",
  },
  {
    heading: "Cookies",
    text: "This website does not use advertising or tracking cookies. Standard technical cookies may be set by the hosting platform (Netlify) to deliver the site securely.",
  },
  {
    heading: "Third-party services",
    text: "Pages on this site include an embedded Google Maps link. If you follow the link, Google's privacy policy applies. Social media icons in the footer link to Facebook, Instagram, X, and LinkedIn, each governed by their own privacy policies.",
  },
  {
    heading: "Data retention",
    text: "Appointment messages sent through WhatsApp are stored in the WhatsApp conversation between you and the clinic. We do not store form submissions on our own servers.",
  },
  {
    heading: "Your rights",
    text: "You may request the deletion of any personal information you have shared with the clinic by emailing us or sending a WhatsApp message. We will respond within a reasonable time.",
  },
  {
    heading: "Changes to this policy",
    text: "We may update this policy from time to time. The current version is always available on this page. Continued use of the website after any change means you accept the updated policy.",
  },
  {
    heading: "Governing law",
    text: "This policy is governed by the laws of India. Any disputes relating to it shall be subject to the jurisdiction of courts in Chennai, Tamil Nadu.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#F8F9FA] min-h-screen">
      <JsonLd data={breadcrumbJsonLd} />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Breadcrumb />

        <h1 className="text-4xl font-bold text-primary mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: December 2026</p>
        <p className="text-lg text-gray-600 mb-10">
          This page explains what information {practiceInfo.name} collects when you use this website, how we use it, and
          how we keep it safe.
        </p>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{section.heading}</h2>
              <p className="text-gray-600 leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 bg-pink-50 rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-primary mb-2">Contact us about privacy</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions about this policy or how your data is handled, please get in touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${practiceInfo.email}`}
              className="inline-block bg-primary text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition font-medium text-center"
            >
              Email us
            </a>
            <Link
              href="/contact"
              className="inline-block border border-primary text-primary px-6 py-3 rounded-xl hover:bg-pink-50 transition font-medium text-center"
            >
              Contact the clinic
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
