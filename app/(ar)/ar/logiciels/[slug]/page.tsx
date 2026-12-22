import { SoftwareDetailPage } from "@/components/pages/DetailPages";
import { allPaths, getDict, metaFor, softwarePath } from "@/i18n";
import { software } from "@/config/software";

export const dynamicParams = false;

export function generateStaticParams() {
  return software.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sw = software.find((s) => s.slug === slug)!;
  const item = getDict("ar").software.items[sw.slug];
  return metaFor("ar", allPaths((l) => softwarePath(l, slug)), `${sw.name} · Manexa`, item.promise, `software-${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <SoftwareDetailPage locale="ar" slug={slug} />;
}
