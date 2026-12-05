import type { Metadata } from "next";
import ServicesPage from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "Website Design, Development, SEO and Hosting",
  description: "Custom business websites for $1000 CAD and optional managed hosting for $150 CAD a month. Design, development, SEO, analytics, and launch support with Stefano Polidori.",
  alternates: { canonical: "https://polidori.dev/services" },
  keywords: ["web design services", "website development services", "SEO services", "managed website hosting", "business website services"],
  openGraph: { title: "Website Design, Development, SEO and Hosting | Polidori Dev", description: "Clear pricing for custom business websites, managed hosting, SEO, analytics, and launch support.", url: "https://polidori.dev/services", type: "website" },
};

export default function Services() { return <ServicesPage />; }
