import { ServiceDetailPage } from "@/components/pages/DetailPages";
import { allPaths, getDict, metaFor, servicePath } from "@/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDict("en").services.items.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getDict("en").services.items.find((s) => s.id === slug)!;
  return metaFor("en", allPaths((l) => servicePath(l, slug)), `${item.name} · Manexa`, item.desc, `service-${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceDetailPage locale="en" slug={slug} />;
}
