import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  Github,
  Lock,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useRef } from "react";
import { ctaVariants } from "@/components/site/cta";
import { Evidence } from "@/components/site/Evidence";
import { Magnetic } from "@/components/site/Magnetic";
import { usePageMotion } from "@/components/site/motion";
import { PageHero } from "@/components/site/PageHero";
import { SectionHead } from "@/components/site/SectionHead";
import { Spotlight } from "@/components/site/Spotlight";
import { featureGallery, screens } from "@/lib/content";
import { pageHead, softwareSchema } from "@/lib/seo";
import {
  DOWNLOAD_URL,
  PUBLISHRANK_RELEASE_REPORT,
  PUBLISHRANK_REPO,
  PUBLISHRANK_URL,
  PUBLISHRANK_VIDEO,
  PUBLISHRANK_WPORG,
  PUBLISHRANK_RELEASES,
  PUBLISHRANK_VERSION,
} from "@/lib/site";

const release = PUBLISHRANK_VERSION;

export const Route = createFileRoute("/publishrank")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/publishrank",
      title: `PublishRank SEO ${release} — WordPress SEO Plugin by UmarJaum`,
      description:
        "PublishRank SEO 2.27.0 corrects News sitemap dates, adds analytics privacy signals and visitor opt-out, protects editorial REST data, and improves sitemap reliability. The supplied test scripts are not in the published source; see the release report for scope and limits.",
      image: "/og/og-publishrank.jpg",
      imageAlt: "UmarJaum's PublishRank SEO for WordPress project, release 2.27.0",
      extraGraph: [softwareSchema()],
    }),
  component: PublishRank,
});

const tools = [
  {
    id: "news-sitemap-dates",
    Icon: Newspaper,
    title: "News sitemap dates stay tied to publication",
    text: "Editing an older article no longer makes it newly eligible or changes its publication date in the News sitemap; the configured freshness window remains intact.",
  },
  {
    id: "analytics-privacy",
    Icon: ShieldCheck,
    title: "First-party analytics privacy controls",
    text: "Do Not Track and Global Privacy Control are honored on the server; visitors can opt out, pseudonymous visitor codes expire after one day, and aggregate-data retention is configurable.",
  },
  {
    id: "rest-privacy",
    Icon: Lock,
    title: "Editorial metadata protected in public REST output",
    text: "Registered PublishRank SEO metadata and public keyword output are protected from anonymous disclosure by default; newsroom duplicate checks also withhold other authors' unpublished headlines.",
  },
  {
    id: "sitemap-reliability",
    Icon: Workflow,
    title: "More reliable sitemap cache and shard counts",
    text: "Site-address, permalink and excluded-category changes refresh the relevant sitemaps, while large sitemap indexes track shard totals and recount overdue counts on demand.",
  },
  {
    id: "seo-score-ceilings",
    Icon: Sparkles,
    title: "SEO scores explain their ceilings",
    text: "Very short content and posts with several failed checks receive a lower score ceiling, with an explanation shown in the score card.",
  },
  {
    id: "report-scope",
    Icon: ShieldCheck,
    title: "Release evidence with explicit limits",
    text: "The supplied report records 321 integration checks and 161 browser checks on disposable WordPress 7.1.5 / PHP 8.4.28 / SQLite. The new test scripts are absent from the published source, and the owner's live site was not tested.",
  },
  {
    id: "classic-editor-dock",
    Icon: Sparkles,
    title: "Earlier editor, media and REST improvements",
    text: "Earlier releases added the Classic Editor dock, Media tab, image licence metadata, search/social previews and publishrank/v1 REST endpoints; those are retained in the release history.",
  },
  {
    id: "schema-studio",
    Icon: Sparkles,
    title: "Schema Studio",
    text: "Build reusable templates for 246 catalogued Schema.org types, assign them to content or individual items, and preview the resulting JSON-LD. Built-in templates start switched off, so existing structured-data output does not change until enabled.",
  },
  {
    id: "schema-diagnostics",
    Icon: Building2,
    title: "Schema diagnostics",
    text: "Inspect JSON syntax, types, properties, values, URLs, nesting, duplicate entities and references. Schema.org validity is shown separately from Google's documented rich-result requirements.",
  },
  {
    id: "multiple-locations",
    Icon: Newspaper,
    title: "Local SEO for up to 50 locations",
    text: "Create branch pages with their own details, hours and LocalBusiness entities connected to the parent organization. The release report records 134 of 134 selectable business types passing registry checks.",
  },
  {
    id: "first-party-analytics",
    Icon: Sparkles,
    title: "First-party Traffic Analytics",
    text: "The carried-forward code measures visits observed after activation; counts are estimates, not perfect visitor identification. Search Console clicks and impressions are separate measurements.",
  },
  {
    id: "woocommerce-seo",
    Icon: Building2,
    title: "WooCommerce SEO tools",
    text: "When WooCommerce is active and the module is enabled, product SEO fields, structured-data paths, templates, an audit and a protected catalogue feed are available. Hosting and store configuration affect behavior.",
  },
  {
    id: "cross-industry-seo",
    Icon: Building2,
    title: "SEO for businesses and websites",
    text: "PublishRank SEO is a WordPress plugin for business and site needs as well as editorial publishing. Code covers metadata, content analysis, structured data, sitemaps, redirects and technical controls; settings and hosting affect behavior.",
  },
  {
    id: "publishing-workflows",
    Icon: Newspaper,
    title: "Publisher and newsroom workflows",
    text: "Newsroom and editorial tools are specialist workflows alongside general website SEO, not the only audience. Related areas include feeds, navigation, notifications and news discovery.",
  },
];

function PublishRank() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow={`02 / Flagship product · PublishRank SEO for WordPress · v${release}`}
        title={
          <>
            PublishRank SEO{" "}
            <span className="serif-accent text-signal-gradient">for every WordPress website.</span>
          </>
        }
        intro={`I’m UmarJaum, developer of PublishRank SEO for WordPress. Version ${release} is a free, open-source release for businesses, stores, creators and publishers, with optional newsroom tools. This update corrects News sitemap publication-date handling, adds server-side analytics privacy signals and visitor opt-out, protects editorial REST data, and improves sitemap reliability and score feedback. The supplied report documents its test environment and limitations.`}
      >
        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <a href={DOWNLOAD_URL} className={ctaVariants({ variant: "signal", size: "lg" })}>
              Download v{release} <ArrowUpRight className="size-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={PUBLISHRANK_WPORG}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaVariants({ variant: "signal", size: "lg" })}
            >
              WordPress.org listing <ArrowUpRight className="size-4" />
            </a>
          </Magnetic>
          <a
            href={PUBLISHRANK_RELEASES}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaVariants({ variant: "glass", size: "lg" })}
          >
            Check release status <ArrowUpRight className="size-4" />
          </a>
          <a
            href={PUBLISHRANK_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaVariants({ variant: "glass", size: "lg" })}
          >
            <Github className="size-4" /> View source
          </a>
          <a
            href={PUBLISHRANK_VIDEO}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaVariants({ variant: "glass", size: "lg" })}
          >
            Watch release video <ArrowUpRight className="size-4" />
          </a>
        </div>
      </PageHero>

      <section className="wrap pb-12">
        <div
          role="note"
          className="glass-strong rounded-2xl border border-primary/20 p-6 md:p-8"
          data-reveal
        >
          <p className="eyebrow">Validation report · {release}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            Release report scope and additional maintainer testing
          </h2>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            The supplied report records 321 integration checks and 161 browser checks on a
            disposable WordPress 7.1.5 / PHP 8.4.28 / SQLite site. These are the report's results,
            not checks independently rerun for this website publication; the owner's live site was
            not tested.
          </p>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            The package lists WordPress 6.3+ and PHP 7.4+ as minimum requirements and WordPress 7.1
            as tested up to. The report did not runtime-test WordPress 6.3 or PHP 7.4;
            MySQL/MariaDB, multisite, WooCommerce and multilingual integrations were also not
            tested.
          </p>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            The report also lists MySQL/MariaDB, multisite, WooCommerce, WPML/Polylang, object
            cache, screen reader and full keyboard-only review, RTL, mobile editor, the Save-button
            lock, load/performance testing, and live Google/social validation services as not
            performed. Compatibility can vary by hosting, theme and plugin combination; no
            search-ranking outcome is claimed.
          </p>
        </div>
      </section>

      <section className="wrap pb-16">
        <div data-scale-in>
          <Evidence
            src={screens.releaseScore}
            alt="PublishRank 2.27.0 SEO Score screen in the WordPress admin"
            label="PublishRank 2.27.0 / SEO Score"
            caption="PublishRank 2.27.0 capture from a disposable local test site with demo content; not a customer or production record."
          />
        </div>
      </section>

      <section className="wrap pb-16" aria-labelledby="release-screenshots-title">
        <SectionHead
          eyebrow="2.27.0 interface evidence"
          title="Privacy choices and mobile sitemap health."
          intro="These supplied screenshots come from the disposable validation site and use demo data; they are not customer or production records. The privacy screen shows the visitor opt-out state, and the Sitemap Hub capture is from a phone-sized viewport."
        />
        <div className="grid gap-5 md:grid-cols-2" data-stagger>
          <Evidence
            src={screens.releaseOptOut}
            alt="PublishRank analytics opt-out confirmation on the demo site"
            label="Analytics / Visitor opt-out"
            caption="The visitor's opt-out choice is confirmed on the local test site."
          />
          <Evidence
            src={screens.releaseSitemap}
            alt="PublishRank 2.27.0 Sitemap Hub on a phone-sized viewport"
            label="Sitemap Hub / Mobile"
            caption="Current-release interface capture at 390 × 844; demo site data only."
          />
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <SectionHead
          eyebrow={`Release changes and product capabilities · ${release}`}
          title="A cross-industry product, with deeper publisher workflows."
          intro="The first cards describe the current 2.27.0 changes using the supplied report; the remaining cards describe carried-forward product areas. The report distinguishes recorded checks from environments and areas not performed."
        />
        <div className="grid gap-4 md:grid-cols-2" data-stagger>
          {tools.map(({ id, Icon, title, text }) => (
            <Spotlight key={id} id={id} tilt className="group scroll-mt-28 p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </Spotlight>
          ))}
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <SectionHead
          eyebrow="Historical 2.26.0 interface evidence"
          title="Earlier screens, with their test context intact."
          intro="These retained captures are from PublishRank 2.26.0, not new 2.26.2 screenshots. They are local test-site screenshots with demo data, not customer or production records."
        />
        <div className="grid gap-5 md:grid-cols-3" data-stagger>
          <Evidence
            src={screens.schema}
            alt="PublishRank schema markup settings"
            label="Schema / Connected graph"
            caption="Schema Studio from the 2.26.0 interface set; template output remains opt-in."
          />
          <Evidence
            src={screens.seoScore}
            alt="PublishRank article SEO review"
            label="SEO / Article review"
            caption="SEO score screen from the 2.26.0 interface set; a checklist, not a promise of rankings."
          />
          <Evidence
            src={screens.newsroom}
            alt="PublishRank newsroom workflow"
            label="Newsroom / Workflow"
            caption="Newsroom workspace from the 2.26.0 interface set."
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4" data-stagger>
          {featureGallery.map((f) => (
            <figure key={f.title} className="group glass overflow-hidden rounded-2xl">
              <div className="overflow-hidden">
                <img
                  src={f.image}
                  alt={`PublishRank ${f.title} screen`}
                  width={1440}
                  height={1000}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 p-4">
                <span className="text-sm font-medium">{f.title}</span>
                <span className="font-mono text-[0.6rem] uppercase tracking-wider text-primary">
                  {f.tag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap py-12">
        <div
          data-reveal
          className="glass-strong spotlight flex flex-col gap-8 rounded-[2rem] p-10 md:flex-row md:items-center md:justify-between md:p-14"
        >
          <div>
            <p className="eyebrow">Official PublishRank resources</p>
            <h2 className="display mt-3 text-[clamp(1.8rem,4vw,3rem)]">
              Explore the product and verify release information.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`${PUBLISHRANK_URL}/features#all-features`}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaVariants({ variant: "signal", size: "lg" })}
            >
              Browse product features <ArrowUpRight className="size-4" />
            </a>
            <a
              href={PUBLISHRANK_RELEASES}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaVariants({ variant: "glass", size: "lg" })}
            >
              Releases and availability <ArrowUpRight className="size-4" />
            </a>
            <a
              href={PUBLISHRANK_RELEASE_REPORT}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaVariants({ variant: "glass", size: "lg" })}
            >
              Read full 2.27.0 validation report <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
