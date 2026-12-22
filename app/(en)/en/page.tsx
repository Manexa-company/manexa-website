import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("en", "home", "home");

export default function Page() {
  return <HomePage locale="en" />;
}
