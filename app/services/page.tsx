import type { Metadata } from "next";
import ServicesPage from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "Website Design, Development, SEO and Hosting",
  description: "Custom business websites and optional managed hosting. Design, development, SEO, analytics, and launch support with Stefano Polidori.",
  alternates: { canonical: "https://polidori.dev/services" },
  keywords: ["web design services", "website development services", "SEO services", "managed website hosting", "business website services"],
  openGraph: { title: "Website Design, Development, SEO and Hosting | Polidori Dev", description: "Custom business websites, managed hosting, SEO, analytics, and launch support.", url: "https://polidori.dev/services", type: "website" },
};

export default function Services() { return <ServicesPage />; }
