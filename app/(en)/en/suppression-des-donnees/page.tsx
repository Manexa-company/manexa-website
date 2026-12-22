import { LegalPage } from "@/components/pages/LegalPage";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("en", "deletion", "deletion");

export default function Page() {
  return <LegalPage locale="en" page="deletion" />;
}
