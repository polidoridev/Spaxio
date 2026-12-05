import ServicesPage from "@/components/ServicesPage";
import { buildSeoMetadata, seoServicePages } from "@/lib/seoServiceContent";

export const metadata = buildSeoMetadata("website-hosting");

export default function WebsiteHostingPage() {
  return <ServicesPage service={seoServicePages["website-hosting"]} />;
}
