import { ServiceDetailPage } from "@/components/pages/DetailPages";
import { allPaths, getDict, metaFor, servicePath } from "@/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDict("fr").services.items.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getDict("fr").services.items.find((s) => s.id === slug)!;
  return metaFor("fr", allPaths((l) => servicePath(l, slug)), `${item.name} · Manexa`, item.desc, `service-${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceDetailPage locale="fr" slug={slug} />;
}
