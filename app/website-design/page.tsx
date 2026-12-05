import ServicesPage from "@/components/ServicesPage";
import { buildSeoMetadata, seoServicePages } from "@/lib/seoServiceContent";

export const metadata = buildSeoMetadata("website-design");

export default function WebsiteDesignPage() {
  return <ServicesPage service={seoServicePages["website-design"]} />;
}
