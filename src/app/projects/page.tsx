import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/Button";
import { ArrowRightIcon } from "@/components/icons";
import { projects } from "@/lib/site";
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "Projects";
const description =
  "Explore AutoTimm and NightFlow: open-source PyTorch computer vision training and offline deep learning experiment management tools built by Noctillio AI.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/projects/",
  keywords: [
    "AutoTimm",
    "NightFlow",
    "computer vision framework",
    "deep learning experiment tracker",
    "offline MLOps",
    "GradCAM",
    "Netron",
  ],
});

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/projects/#webpage`,
      url: `${SITE_URL}/projects/`,
      name: `${title} · Noctillio AI`,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": ["SoftwareApplication", "SoftwareSourceCode"],
            name: project.name,
            description: project.description,
            url: project.liveUrl,
            codeRepository: project.repoUrl,
            image: `${SITE_URL}${project.banner ?? project.logo}`,
            applicationCategory: "DeveloperApplication",
            operatingSystem:
              project.operatingSystem ??
              (project.tags.includes("Desktop App")
                ? "macOS, Linux"
                : "Cross-platform"),
            ...(project.programmingLanguage
              ? { programmingLanguage: project.programmingLanguage }
              : {}),
            isAccessibleForFree: true,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: { "@id": ORGANIZATION_ID },
            publisher: { "@id": ORGANIZATION_ID },
          },
        })),
      },
    },
    createBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects/" },
    ]),
  ],
};

export default function ProjectsPage() {
  return (
    <section className="py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectsJsonLd) }}
      />
      <Container>
        <SectionHeading
          level="h1"
          eyebrow="Our projects"
          title="Tools we're building in the open"
          description="Every project here is real, actively maintained, and open for contributions. Start with an existing project, or bring an idea for the next one."
        />

        <div className="mt-14 flex flex-col gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="card-glow surface-gradient mt-16 rounded-3xl border border-border p-10 text-center sm:p-14">
          <h2 className="text-2xl font-semibold tracking-tight text-[color:var(--card-heading)] sm:text-3xl">
            Have an idea for the next Noctillio AI tool?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--card-body)]">
            Video processing pipelines, VLM fine-tuning utilities, dataset tooling:
            if it removes friction from a deep learning workflow, we want to hear
            about it.
          </p>
          <div className="mt-7 flex justify-center">
            <Button href="/contribute" variant="primary">
              Propose a project
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
