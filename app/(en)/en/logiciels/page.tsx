import { SoftwarePage } from "@/components/pages/InnerPages";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("en", "software", "software");

export default function Page() {
  return <SoftwarePage locale="en" />;
}
