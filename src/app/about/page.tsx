import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "About";
const description =
  "Learn what Noctillio AI stands for, why our deep learning tools like AutoTimm and NightFlow are open source, and how we collaborate in the open.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/about/",
  keywords: [
    "about Noctillio AI",
    "open-source AI community",
    "deep learning mission",
    "reproducible ML",
  ],
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about/#webpage`,
      url: `${SITE_URL}/about/`,
      name: `${title} · Noctillio AI`,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": ORGANIZATION_ID },
    },
    createBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about/" },
    ]),
  ],
};

const openSourceReasons = [
  {
    title: "Transparency over black boxes",
    body:
      "Deep learning already has enough opaque behavior in the models themselves. The tooling around it (training loops, data pipelines, experiment tracking) shouldn't add more. Every line of every Noctillio AI project is inspectable, forkable, and yours to audit.",
  },
  {
    title: "Reproducibility by default",
    body:
      "A training framework or experiment tracker that you can't run yourself isn't really a tool, it's a demo. Open source keeps the whole pipeline reproducible, from install to inference.",
  },
  {
    title: "Built on open shoulders",
    body:
      "AutoTimm exists because timm, PyTorch, and PyTorch Lightning were open. NightFlow exists because Netron and Hugging Face were open. Shipping openly is how we pay that forward.",
  },
  {
    title: "Better tools, faster",
    body:
      "The fastest way to find the rough edges in a training framework is to have people outside your own head using it, breaking it, and filing issues. Open source is the review process.",
  },
];

const collaborateReasons = [
  {
    title: "The surface area is too big for one person",
    body:
      "Vision architectures, video pipelines, VLM fine-tuning, desktop app engineering, MLOps, docs: each is its own discipline. No single maintainer can go deep on all of them at once.",
  },
  {
    title: "Different hardware, different bugs",
    body:
      "AutoTimm and NightFlow get tested against the GPUs and setups we have access to. Contributors running different hardware, OSes, and datasets surface issues we'd never catch alone.",
  },
  {
    title: "Fresh problems worth solving",
    body:
      "Good-first-issues, architecture questions, and open feature requests are waiting on both projects: real, useful work, not busywork.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd) }}
      />
      <section className="pt-20 pb-16 sm:pt-28">
        <Container>
          <SectionHeading
            level="h1"
            eyebrow="About Noctillio AI"
            title="Deep learning research happens at odd hours. We build for that."
            description="Noctillio AI is a free, open-source community building tools for deep learning: image processing, video processing, model training, and vision-language model fine-tuning."
          />
        </Container>
      </section>

      {/* The name */}
      <section className="border-y border-border py-20">
        <Container className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="animate-pulse-glow absolute inset-0 -z-10 rounded-full bg-accent/25 blur-3xl" />
              <Image
                src="/logo/noctillio-mark-white.png"
                alt="Noctillio AI owl mark"
                width={220}
                height={160}
                className="h-40 w-auto sm:h-48"
              />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              What &quot;Noctillio&quot; stands for
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              The name leans on <em>nocturnal</em>: the long, late-night training
              runs, the debugging sessions that stretch past midnight, the quiet
              hours when most real progress on a hard model actually happens. The
              owl in the mark is the through-line: sharp-eyed in low light, patient,
              and always watching the loss curve.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Noctillio AI isn&apos;t a company and it isn&apos;t a product; it&apos;s a
              community of people building the tools we personally needed and
              couldn&apos;t find, then deciding to give them away.
            </p>
          </div>
        </Container>
      </section>

      {/* Why open source */}
      <section className="py-20">
        <Container>
          <SectionHeading title="Why everything we build is open source" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {openSourceReasons.map((r) => (
              <div
                key={r.title}
                className="card-glow surface-gradient rounded-2xl border border-border p-6"
              >
                <h3 className="text-base font-semibold text-[color:var(--card-heading)]">{r.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--card-body)]">{r.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why collaborators */}
      <section className="border-t border-border py-20">
        <Container>
          <SectionHeading title="Why we're actively looking for collaborators" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {collaborateReasons.map((r) => (
              <div key={r.title}>
                <h3 className="text-base font-semibold">{r.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="/contribute" variant="primary">
              See how to contribute
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
