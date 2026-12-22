import { SoftwarePage } from "@/components/pages/InnerPages";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("ar", "software", "software");

export default function Page() {
  return <SoftwarePage locale="ar" />;
}
