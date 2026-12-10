import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  Github,
  Lock,
  Newspaper,
  ShieldCheck,
  Sparkles,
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
        "PublishRank SEO 2.28.0 adds one-save Minor edit, a shorter admin menu and permission-aware block-editor SEO controls.",
      image: "/og/og-publishrank.jpg",
      imageAlt: "UmarJaum's PublishRank SEO for WordPress project, release 2.28.0",
      extraGraph: [softwareSchema()],
    }),
  component: PublishRank,
});

const tools = [
  {
    id: "minor-edit",
    Icon: ShieldCheck,
    title: "Correct a typo without changing the last updated date",
    text: "Minor edit applies to one save on a published post. It never changes the publication date, is skipped if the headline, date or status changes, and records each use for editorial review.",
  },
  {
    id: "focused-editor",
    Icon: Sparkles,
    title: "A shorter admin menu and SEO panel",
    text: "The main PublishRank screens stay in view while less-used screens move under More tools. The block-editor SEO panel fits six tabs on one row and uses a compact score summary.",
  },
  {
    id: "role-aware-seo",
    Icon: Lock,
    title: "Permission-aware block editor",
    text: "Users without Edit SEO permission now see read-only fields and an explanation in the block-editor panel. The server-side capability check still protects saves.",
  },
  {
    id: "package-compatibility",
    Icon: Lock,
    title: "Package requirements and test scope",
    text: "The 2.28.0 package requires WordPress 6.3+ and PHP 7.4+ and lists WordPress 7.1 as tested up to. The supplied status note reports targeted WordPress 7.2 / PHP 8.4 / SQLite checks; PHP 7.4, MySQL/MariaDB and the owner's live site were not verified.",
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
        intro={`I’m UmarJaum, developer of PublishRank SEO for WordPress. Version ${release} is a free, open-source release for businesses, stores, creators and publishers, with optional newsroom tools. This update adds one-save Minor edit for typo fixes on published posts, shortens the admin menu and editor panel, and makes block-editor SEO fields read-only for users without the Edit SEO permission. The supplied report documents its test environment and limitations.`}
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
          <p className="eyebrow">Release note · {release}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            Release note and package metadata
          </h2>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            The package changelog describes a shorter admin menu and block-editor SEO panel, the
            one-save Minor edit option for published-post typo fixes, and corrected read-only
            behavior for users without Edit SEO permission.
          </p>
          <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">
            The package lists WordPress 6.3+ and PHP 7.4+ as minimum requirements and WordPress 7.1
            as tested up to. The supplied status note reports 346 integration checks on sandbox
            WordPress 7.2 / PHP 8.4 / SQLite and browser runs as administrator, author and
            contributor. PHP 7.4, MySQL/MariaDB and the owner's live site were not verified for this
            release.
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
            caption="Historical 2.27.0 interface capture at 390 × 844; demo site data only."
          />
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <SectionHead
          eyebrow={`Release fix and product capabilities · ${release}`}
          title="A cross-industry product, with deeper publisher workflows."
          intro="The first cards describe the 2.28.0 Minor edit, focused editor changes and package test scope. The remaining cards describe product capabilities carried forward from earlier releases."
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
              Read full 2.28.0 release report <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
