import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SegmentDivider } from "@/components/brand/Motifs";
import { Hero } from "@/components/home/Hero";
import { Vision } from "@/components/home/Vision";
import { Services } from "@/components/home/Services";
import { SoftwareSection } from "@/components/home/SoftwareSection";
import { Ticker } from "@/components/home/Ticker";
import { Assistant } from "@/components/home/Assistant";
import { FinalCta, HowWeWork, Requirements, WhoWeHelp } from "@/components/home/Closing";
import { getDict, path, type Locale } from "@/i18n";
import { site } from "@/config/site";

function LocalBusinessJsonLd({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Manexa",
    description: d.meta.home.description,
    url: `${site.url}${path(locale, "home")}`,
    telephone: site.phone.tel,
    email: site.email, // TODO
    image: `${site.url}/og/${locale}-home.png`,
    logo: `${site.url}/favicon.svg`,
    areaServed: { "@type": "Country", name: "Algeria" },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address, // TODO
      addressLocality: site.city.fr,
      addressRegion: site.wilaya,
      addressCountry: "DZ",
    },
    availableLanguage: ["fr", "ar", "en"],
    sameAs: [site.social.facebook, site.social.instagram].filter((u) => u.startsWith("http")),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function HomePage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <>
      <Header locale={locale} route="home" />
      <main id="main" data-page="home">
        <Hero locale={locale} />
        <Vision locale={locale} />
        <SegmentDivider />
        <Services locale={locale} />
        <SoftwareSection locale={locale} />
        <Ticker
          label={d.ticker.label}
          events={d.ticker.events}
          bigNumber={d.ticker.bigNumber}
          bigLabel={d.ticker.bigLabel}
          pauseLabel={d.common.pauseAnimation}
          playLabel={d.common.playAnimation}
        />
        <Assistant locale={locale} />
        <Requirements locale={locale} />
        <HowWeWork locale={locale} />
        <WhoWeHelp locale={locale} />
        <FinalCta locale={locale} />
      </main>
      <Footer locale={locale} />
      <LocalBusinessJsonLd locale={locale} />
    </>
  );
}
