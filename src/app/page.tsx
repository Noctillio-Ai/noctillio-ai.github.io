import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRightIcon, GitHubIcon, SparkleIcon } from "@/components/icons";
import { site } from "@/lib/site";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: DEFAULT_TITLE,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: site.description,
    url: "/",
    siteName: site.name,
    images: [DEFAULT_OG_IMAGE],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: site.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: site.name,
      alternateName: [site.alternateName, "noctillio-ai.github.io"],
      url: `${SITE_URL}/`,
      description: site.description,
      inLanguage: "en-US",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: DEFAULT_TITLE,
      description: site.description,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-28">
        <Container className="relative z-10">
          <div className="flex flex-col items-center text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong bg-background-elevated px-4 py-1.5 text-xs font-medium text-muted">
              <SparkleIcon className="h-3.5 w-3.5 text-accent" />
              An open-source deep learning collective
            </span>

            <div className="animate-float-slow relative mb-8">
              <div className="animate-pulse-glow absolute inset-0 -z-10 rounded-full bg-accent/30 blur-3xl" />
              <Image
                src="/logo/noctillio-mark-white.png"
                alt="Noctillio AI owl mark"
                width={140}
                height={100}
                className="h-24 w-auto sm:h-28"
                preload
              />
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              We build the tools that make{" "}
              <span className="text-gradient">deep learning</span> less tedious.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {site.name} is a free, open-source community building practical tooling
              for image processing, video processing, model training, and VLM
              fine-tuning, so the next great CV pipeline doesn&apos;t start from zero.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button href="/projects" variant="primary">
                Explore our projects
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href={site.githubOrg} external variant="secondary">
                <GitHubIcon className="h-4 w-4" />
                View on GitHub
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* What / Why / Who strip */}
      <section className="border-t border-border">
        <Container className="grid gap-10 pt-16 pb-14 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {[
            {
              title: "What we build",
              body:
                "Focused, well-engineered tools across the deep learning workflow, from training frameworks like AutoTimm to experiment tooling like NightFlow.",
              href: "/projects",
              cta: "See the projects",
            },
            {
              title: "Why open source",
              body:
                "Research tooling should be inspectable, reproducible, and free to build on, not locked behind a product. Every line ships in the open.",
              href: "/about",
              cta: "Read our mission",
            },
            {
              title: "Why we need you",
              body:
                "Deep learning moves across too many fronts (vision, video, systems, UX) for one person to cover alone. We're looking for collaborators.",
              href: "/contribute",
              cta: "Get involved",
            },
          ].map((item) => (
            <div key={item.title} className="sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform hover:translate-x-0.5"
              >
                {item.cta}
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </Container>
      </section>

      {/* Collaborator CTA */}
      <section className="pt-14 pb-28 sm:pt-16">
        <Container>
          <div className="card-glow surface-gradient relative overflow-hidden rounded-3xl border border-border px-8 py-16 text-center sm:px-16">
            <div className="animate-pulse-glow pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl" />
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--card-heading)] sm:text-4xl">
              Deep learning at night needs more hands.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[color:var(--card-body)]">
              Whether it&apos;s a new backbone, a bug fix, a UI polish, or docs,
              there&apos;s a good first issue with your name on it.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contribute" variant="primary">
                Start contributing
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href="/about" variant="secondary">
                Read our mission
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
