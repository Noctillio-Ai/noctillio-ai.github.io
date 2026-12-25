import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on Noctillio AI.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="text-center">
        <p className="text-sm font-mono uppercase tracking-wider text-accent">
          404
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="primary">
            Back to home
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
          <Button href="/projects" variant="secondary">
            Explore projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
