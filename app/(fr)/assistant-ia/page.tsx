import { AssistantPage } from "@/components/pages/InnerPages";
import { pageMetadata } from "@/i18n";

export const metadata = pageMetadata("fr", "assistant", "assistant");

export default function Page() {
  return <AssistantPage locale="fr" />;
}
