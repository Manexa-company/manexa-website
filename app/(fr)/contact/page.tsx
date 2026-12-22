import { ContactPage } from "@/components/pages/InnerPages";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("fr", "contact", "contact");

export default function Page() {
  return <ContactPage locale="fr" />;
}
