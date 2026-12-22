import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("fr", "home", "home");

export default function Page() {
  return <HomePage locale="fr" />;
}
