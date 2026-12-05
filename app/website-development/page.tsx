import ServicesPage from "@/components/ServicesPage";
import { buildSeoMetadata, seoServicePages } from "@/lib/seoServiceContent";

export const metadata = buildSeoMetadata("website-development");

export default function WebsiteDevelopmentPage() {
  return <ServicesPage service={seoServicePages["website-development"]} />;
}
