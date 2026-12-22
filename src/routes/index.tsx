import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BadgeCheck,
  Braces,
  Compass,
  Megaphone,
  Network,
  Rocket,
} from "lucide-react";
import { useRef } from "react";
import developerDesk from "@/assets/developer-desk.jpg.asset.json";
import { ctaVariants } from "@/components/site/cta";
import { Evidence } from "@/components/site/Evidence";
import { Magnetic } from "@/components/site/Magnetic";
import { usePageMotion } from "@/components/site/motion";
import { SectionHead } from "@/components/site/SectionHead";
import { SocialCards } from "@/components/site/SocialIcons";
import { Spotlight } from "@/components/site/Spotlight";
import { capabilities, faqs, principles, screens, stats, workflow, work } from "@/lib/content";
import { isNewYear2027Active, newYear2027CreativeWorkSchema } from "@/lib/new-year-2027";
import { faqSchema, pageHead, softwareSchema } from "@/lib/seo";
import {
  DESCRIPTION,
  PUBLISHRANK_URL,
  PUBLISHRANK_VERSION,
  PUBLISHRANK_WPORG,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => {
    const now = Date.now();
    const seasonal = isNewYear2027Active(now);
    const title = seasonal
      ? "Happy New Year 2027 from UmarJaum — Muhammad Umar Jabbar"
      : "UmarJaum | Physicist, Developer & SEO Engineer";
    const description = seasonal
      ? "Happy New Year 2027 from UmarJaum. A fresh year and a clearer path forward from Muhammad Umar Jabbar, founder of PublishRank."
      : DESCRIPTION;
    const seasonalSchema = newYear2027CreativeWorkSchema(now, {
      siteUrl: SITE_URL,
      siteName: SITE_NAME,
      description,
    });

    return pageHead({
      path: "/",
      title,
      description,
      image: "/og/og-home.jpg",
      imageAlt: seasonal
        ? "Happy New Year 2027 from UmarJaum — Muhammad Umar Jabbar"
        : "UmarJaum — Build the system. Explain the signal. Physicist, developer and SEO of PublishRank",
      pageType: "ProfilePage",
      extraGraph: [softwareSchema(), faqSchema("/"), ...(seasonalSchema ? [seasonalSchema] : [])],
    });
  },
  component: Home,
});

const capabilityIcons = [Network, Braces, Compass, Megaphone, Atom, Rocket];
const workflowIcons = [Compass, Network, Braces, Rocket];

function Home() {
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref);

  return (
    <div ref={ref}>
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="bg-aurora pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="bg-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 size-[34rem] rounded-full bg-signal opacity-15 blur-[140px]"
        />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div
              data-hero-fade
              className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-xs"
            >
              <span className="rounded-full bg-mint/15 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-mint">
                v{PUBLISHRANK_VERSION}
              </span>
              <a
                href={PUBLISHRANK_WPORG}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                PublishRank on WordPress.org <ArrowRight className="size-3" aria-hidden="true" />
              </a>
            </div>
            <p data-hero-fade className="eyebrow mt-8">
              Product founder · WordPress systems · Search visibility
            </p>
            <h1
              data-split="hero"
              className="display mt-5 max-w-3xl text-[clamp(2.5rem,5.8vw,4.4rem)]"
            >
              Software for teams responsible for what the web publishes.
              <span className="serif-accent mt-2 block text-signal-gradient">
                Build the system. Explain the signal.
              </span>
            </h1>
            <p
              data-hero-fade
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              I’m Muhammad Umar Jabbar — known publicly as UmarJaum — a physicist, developer and SEO
              engineer. I founded and build PublishRank, a free, open-source WordPress SEO plugin
              for businesses, publishers and teams managing search, content and site operations.
            </p>
            <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Link to="/publishrank" className={ctaVariants({ variant: "signal", size: "lg" })}>
                  Explore PublishRank <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
              <Link to="/about" className={ctaVariants({ variant: "outline", size: "lg" })}>
                Meet the founder
              </Link>
            </div>
            <a
              data-hero-fade
              href={PUBLISHRANK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary"
            >
              <BadgeCheck className="size-4 text-mint" aria-hidden="true" />
              <span className="link-underline">Visit the official PublishRank website</span>
              <ArrowUpRight className="size-4" />
            </a>
            <dl
              data-hero-fade
              className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-border pt-5 font-mono text-[0.68rem] uppercase tracking-[0.12em]"
            >
              {[
                ["Role", "Founder"],
                ["Product", "PublishRank"],
                ["Base", "Pakistan"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1.5 text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div data-scale-in="hero">
              <Evidence
                priority
                src={screens.releaseScore}
                alt="PublishRank 2.27.0 SEO Score screen inside the WordPress admin"
                label="PublishRank 2.27.0 / SEO Score"
                caption="Historical 2.27.0 interface capture from a disposable WordPress test site with demo content; not a customer or production record."
                className="shadow-[0_40px_120px_-30px_color-mix(in_oklab,var(--signal)_35%,transparent)]"
              />
            </div>
            <div
              data-hero-fade
              className="glass-strong absolute -left-5 -top-6 hidden items-center gap-3 rounded-2xl px-4 py-3 md:flex"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-mint/15 text-mint">
                <BadgeCheck className="size-5" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold">Reviewable output</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                  Metadata · schema · sitemap
                </span>
              </span>
            </div>
            <div
              data-hero-fade
              className="glass-strong absolute -bottom-5 right-5 hidden items-center gap-3 rounded-2xl px-4 py-3 md:flex"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-primary/15 text-primary">
                <Braces className="size-5" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold">Open-source product</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                  WordPress · GPLv2+
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-10 md:py-14" aria-label="Product facts">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-stagger>
          {stats.map((stat) => (
            <Spotlight key={stat.label} className="p-5 md:p-6">
              <p className="display text-[clamp(1.8rem,3.5vw,2.8rem)]">
                {stat.display ? (
                  <span className="text-signal-gradient">{stat.display}</span>
                ) : (
                  <>
                    <span data-counter={stat.value}>{stat.value}</span>
                    <span className="text-primary">{stat.suffix}</span>
                  </>
                )}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </Spotlight>
          ))}
        </div>
      </section>

      <section className="wrap py-14 md:py-20" aria-labelledby="flagship-title">
        <div className="glass-strong grid gap-8 overflow-hidden rounded-[2rem] p-7 md:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">Flagship product · PublishRank SEO for WordPress</p>
            <h2 id="flagship-title" className="display mt-4 text-[clamp(1.9rem,3.6vw,3rem)]">
              A product for search, publishing and site operations.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              PublishRank is a free, open-source WordPress SEO plugin for businesses and publishers.
              It brings metadata, connected schema, sitemaps, Local SEO, redirects and specialist
              editorial tools into one product.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "134 Local SEO business profiles across 14 niches",
                "Page-level SEO, structured data and previews",
                "XML, News and other sitemap workflows",
                "Optional newsroom, security and site controls",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/publishrank" className={ctaVariants({ variant: "signal", size: "lg" })}>
                Product overview <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={PUBLISHRANK_WPORG}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaVariants({ variant: "outline", size: "lg" })}
              >
                WordPress.org listing <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Search controls", "Titles, descriptions, canonicals and robots directives."],
              ["02", "Structured output", "Connected schema and public sitemap signals."],
              ["03", "Business visibility", "Local profiles and WooCommerce SEO."],
              ["04", "Publishing operations", "Editorial, access and technical workflows."],
            ].map(([number, title, text]) => (
              <article
                key={number}
                className="rounded-2xl border border-border bg-background/60 p-5"
              >
                <span className="font-mono text-xs text-primary">{number}</span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="capabilities-title">
        <SectionHead
          eyebrow="Product capabilities"
          title={<>Built around the systems teams need to manage content.</>}
          intro="The work spans site-level search controls, business information, structured data and publishing workflows."
        />
        <div className="grid gap-4 md:grid-cols-6" data-stagger>
          {capabilities.map(([title, text], index) => {
            const Icon = capabilityIcons[index] ?? Network;
            return (
              <Spotlight
                key={title}
                className={cn(
                  "group p-7",
                  index === 0 ? "md:col-span-4" : index === 1 ? "md:col-span-2" : "md:col-span-3",
                )}
              >
                <span className="grid size-12 place-items-center rounded-2xl border border-border bg-background/40 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-7 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{text}</p>
              </Spotlight>
            );
          })}
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="workflow-title">
        <SectionHead
          eyebrow="Delivery model"
          title={<>Move from a clear problem to a system people can operate.</>}
          intro="A focused process keeps product decisions connected to the publishing context and visible site output."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-stagger>
          {workflow.map((step, index) => {
            const Icon = workflowIcons[index] ?? Compass;
            return (
              <Spotlight key={step.number} className="flex min-h-60 flex-col justify-between p-7">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl border border-border bg-background/40 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-sm text-primary">{step.number}</span>
                </div>
                <div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Spotlight>
            );
          })}
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="work-title">
        <SectionHead
          align="center"
          eyebrow="Selected work"
          title="A product shaped around real publishing surfaces."
          action={
            <Link to="/work" className={ctaVariants({ variant: "glass" })}>
              View all work <ArrowUpRight className="size-4" />
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-3" data-stagger>
          {work.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              {...("hash" in item ? { hash: item.hash } : {})}
              className="group spotlight glass block overflow-hidden rounded-3xl"
            >
              <div className="overflow-hidden border-b border-border" data-clip>
                <img
                  src={item.image}
                  alt={`${item.title} — PublishRank interface`}
                  width={1440}
                  height={1000}
                  loading="lazy"
                  className="aspect-[1.4] w-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-primary">
                  {item.type}
                </span>
                <h3 className="mt-3 flex items-center justify-between text-2xl font-semibold tracking-tight">
                  {item.title}
                  <ArrowUpRight className="size-5 text-muted-foreground" />
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="principles-title">
        <SectionHead
          eyebrow="Working principles"
          title={<>Make complex publishing work easier to explain.</>}
          intro="Product decisions should stay connected to the people who configure, publish and maintain the system."
        />
        <div className="grid gap-4 md:grid-cols-3" data-stagger>
          {principles.map((principle) => (
            <Spotlight
              key={principle.number}
              className="flex min-h-64 flex-col justify-between p-7"
            >
              <span className="font-mono text-sm text-primary">{principle.number}</span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{principle.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{principle.text}</p>
              </div>
            </Spotlight>
          ))}
        </div>
      </section>

      <section className="relative py-16 md:py-24" aria-labelledby="founder-title">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative overflow-hidden rounded-[2rem]" data-scale-in>
            <img
              src={developerDesk.url}
              alt="A developer workstation with code on screen"
              width={1500}
              height={998}
              loading="lazy"
              data-parallax="-8"
              className="h-full w-full scale-105 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="glass-strong absolute inset-x-5 bottom-5 rounded-2xl p-5">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-primary">
                Method
              </p>
              <p className="mt-2 font-medium">Model → Measure → Explain → Ship</p>
            </div>
          </div>
          <div>
            <p className="eyebrow" data-reveal>
              Founder perspective
            </p>
            <h2
              id="founder-title"
              data-split="scroll"
              className="display mt-4 text-[clamp(1.9rem,3.6vw,3rem)]"
            >
              A physicist’s discipline,{" "}
              <span className="serif-accent text-signal-gradient">
                applied to publishing software.
              </span>
            </h2>
            <div
              className="mt-7 space-y-4 text-lg leading-relaxed text-muted-foreground"
              data-stagger
            >
              <p>
                Physics trains me to describe a system precisely, measure what it does and check
                assumptions against evidence.
              </p>
              <p>
                I bring that approach to product design: make settings inspectable, document
                decisions and show what the software outputs.
              </p>
            </div>
            <Link to="/about" className={cn(ctaVariants({ variant: "glass" }), "mt-8")} data-reveal>
              Read the founder story <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="faq-preview-title">
        <SectionHead
          align="center"
          eyebrow="Questions people ask"
          title="Direct answers about the work and product."
          action={
            <Link to="/faq" className={ctaVariants({ variant: "glass" })}>
              All FAQs <ArrowUpRight className="size-4" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-2" data-stagger>
          {faqs.slice(0, 4).map(([question, answer]) => (
            <Spotlight key={question} className="p-7">
              <h3 className="text-lg font-semibold tracking-tight">{question}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
            </Spotlight>
          ))}
        </div>
      </section>

      <section className="wrap py-12" aria-labelledby="contact-title">
        <div className="relative overflow-hidden rounded-[2rem] bg-signal p-8 text-primary-foreground md:p-14">
          <div
            className="bg-grid pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em]">Contact</p>
              <h2 id="contact-title" className="display mt-4 text-[clamp(1.9rem,3.6vw,3rem)]">
                Discuss a publishing system or product question.
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-primary-foreground/85">
                Share the context, the goal and the constraints. I’ll respond with the best next
                step.
              </p>
            </div>
            <Magnetic>
              <Link to="/contact" className={ctaVariants({ variant: "ink", size: "lg" })}>
                Contact UmarJaum <ArrowUpRight className="size-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <SectionHead
          align="center"
          eyebrow="Public work"
          title="Follow the product as it ships."
          intro="Product releases, publishing experiments and SEO notes."
        />
        <SocialCards includeSite />
      </section>
    </div>
  );
}
