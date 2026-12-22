import { LegalPage } from "@/components/pages/LegalPage";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("fr", "mentions", "mentions");

export default function Page() {
  return <LegalPage locale="fr" page="mentions" />;
}
