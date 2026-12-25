import Image from "next/image";
import Link from "next/link";
import { nav, site, projects } from "@/lib/site";
import { DiscordIcon, GitHubIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-[#050609]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:grid md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/logo/noctillio-mark-white.png"
                alt="Noctillio AI owl mark"
                width={30}
                height={22}
                className="h-6 w-auto"
              />
              <span className="text-base font-semibold tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={site.githubOrg}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Noctillio AI on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={site.discord}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Noctillio AI on Discord"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-muted transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground"
              >
                <DiscordIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:contents">
            <nav aria-label="Site">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-2">
                Site
              </p>
              <ul className="mt-4 space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-muted transition-colors hover:text-foreground">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Projects">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-2">
                Projects
              </p>
              <ul className="mt-4 space-y-2.5">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 space-y-1 border-t border-border pt-6 text-center text-xs text-muted-2">
          <p>© {year} Noctillio AI.</p>
          <p>Open source under each project&apos;s own license.</p>
        </div>
      </div>
    </footer>
  );
}
