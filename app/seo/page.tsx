import ServicesPage from "@/components/ServicesPage";
import { buildSeoMetadata, seoServicePages } from "@/lib/seoServiceContent";

export const metadata = buildSeoMetadata("seo");

export default function SeoPage() {
  return <ServicesPage service={seoServicePages["seo"]} />;
}
