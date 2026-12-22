import { LegalPage } from "@/components/pages/LegalPage";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("ar", "terms", "terms");

export default function Page() {
  return <LegalPage locale="ar" page="terms" />;
}
