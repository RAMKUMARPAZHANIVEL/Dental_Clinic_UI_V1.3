import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import JsonLd from "../../components/seo/JsonLd";
import { absoluteUrl, practiceInfo } from "../utils/config";
import { pageMetadata } from "../utils/seo";

export const metadata = pageMetadata({
  title: "Terms of Use | Phoenix Dental Care",
  description:
    "Terms and conditions for using the Dr. Divya's Phoenix Dental Care website. This site provides general dental information, not personal medical advice.",
  path: "/terms-of-use",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Terms of Use", item: absoluteUrl("/terms-of-use") },
  ],
};

const sections = [
  {
    heading: "Use of this website",
    text: "This website is for general information about Dr. Divya's Phoenix Dental Care and the dental services offered at the clinic. By using this website, you agree to these terms. If you do not agree, please do not use the site.",
  },
  {
    heading: "Not a substitute for professional advice",
    text: "The information on this website is provided for general guidance only. It is not a substitute for a professional dental consultation, diagnosis, or treatment. Always seek advice from a qualified dentist for any dental health concern. Do not delay or disregard professional advice because of something you have read on this website.",
  },
  {
    heading: "Appointment requests",
    text: "Submitting a contact form or sending a WhatsApp message does not confirm an appointment. Appointments are confirmed only when the clinic responds directly to you. The clinic reserves the right to reschedule or decline an appointment.",
  },
  {
    heading: "Accuracy of information",
    text: "We make reasonable efforts to keep the information on this website accurate and up to date. However, we cannot guarantee that all details — including treatment descriptions, timings and contact information — are free from errors at all times. Verify important details with the clinic directly before visiting.",
  },
  {
    heading: "Intellectual property",
    text: "All text, images, logos and other content on this website are the property of Dr. Divya's Phoenix Dental Care or its licensors. You may not reproduce, distribute or use any content without written permission.",
  },
  {
    heading: "External links",
    text: "This website contains links to third-party services including Google Maps, WhatsApp, Facebook, Instagram, X, and LinkedIn. We are not responsible for the content or privacy practices of those services.",
  },
  {
    heading: "Limitation of liability",
    text: "To the fullest extent permitted by law, the clinic and its staff are not liable for any loss or damage arising from your use of this website or reliance on any information contained in it.",
  },
  {
    heading: "Changes to these terms",
    text: "We may update these terms at any time. The current version is always available on this page. Continued use of the website after any update means you accept the revised terms.",
  },
  {
    heading: "Governing law",
    text: "These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Chennai, Tamil Nadu.",
  },
];

export default function TermsOfUsePage() {
  return (
    <main className="bg-[#F8F9FA] min-h-screen">
      <JsonLd data={breadcrumbJsonLd} />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Breadcrumb />

        <h1 className="text-4xl font-bold text-primary mb-2">Terms of Use</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: December 2026</p>
        <p className="text-lg text-gray-600 mb-10">
          Please read these terms before using the {practiceInfo.name} website.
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
          <h2 className="text-xl font-semibold text-primary mb-2">Questions about these terms?</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions, please contact the clinic directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${practiceInfo.email}`}
              className="inline-block bg-primary text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition font-medium text-center"
            >
              Email us
            </a>
            <Link
              href="/privacy-policy"
              className="inline-block border border-primary text-primary px-6 py-3 rounded-xl hover:bg-pink-50 transition font-medium text-center"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
