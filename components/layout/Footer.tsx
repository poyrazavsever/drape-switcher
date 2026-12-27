"use client";

import Image from "next/image";
import Link from "next/link";
import { Icons } from "../icons";
import { Lang, content } from "@/landing/content";

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = content[lang].footer;

  const footerLinks = {
    product: [
      { label: t.documentation, href: "/docs" },
      { label: t.showcase, href: "#showcase" },
      { label: t.features, href: "#features" },
      {
        label: t.changelog,
        href: "https://github.com/poyrazavsever/drape-switcher/releases",
        external: true,
      },
    ],
    resources: [
      {
        label: t.github,
        href: "https://github.com/poyrazavsever/drape-switcher",
        external: true,
      },
      {
        label: t.npmPackage,
        href: "https://www.npmjs.com/package/@drapeui/switcher",
        external: true,
      },
      { label: t.blog, href: "https://poyrazavsever.com/blog", external: true },
    ],
    community: [
      {
        label: t.twitter,
        href: "https://twitter.com/poyrazavsever",
        external: true,
      },
      {
        label: t.buyMeACoffee,
        href: "https://www.buymeacoffee.com/poyrazavsever",
        external: true,
      },
    ],
  };

  return (
    <footer className="relative border-t border-surface-200/50 bg-gradient-to-b from-surface-50/50 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-50">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-6 group"
            >
              <Image src="/brand/logo.svg" alt="Drape Switcher" width={192} height={30} className="family-logo light-logo"/>
 <Image src="/brand/logo-dark.svg" alt="Drape Switcher" width={192} height={30} className="family-logo dark-logo"/>
 </Link>
            <p className="text-secondary text-sm leading-relaxed mb-6 max-w-sm">
              {t.description}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/poyrazavsever/drape-switcher"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-surface-100 border border-surface-200/50 flex items-center justify-center text-secondary hover:text-foreground hover:bg-surface-200 transition-all"
              >
                <Icons.Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/poyrazavsever"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-surface-100 border border-surface-200/50 flex items-center justify-center text-secondary hover:text-foreground hover:bg-surface-200 transition-all"
              >
                <Icons.Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.buymeacoffee.com/poyrazavsever"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-surface-100 border border-surface-200/50 flex items-center justify-center text-secondary hover:text-amber-500 hover:bg-amber-50 transition-all"
              >
                <Icons.Coffee className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.product}</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      className="text-sm text-secondary hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {link.label}
                      <Icons.External className="w-3 h-3 opacity-50" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-secondary hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t.resources}
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    className="text-sm text-secondary hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    <Icons.External className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t.community}
            </h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    className="text-sm text-secondary hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    <Icons.External className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
            {/* MIT Badge */}
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-600 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              {t.mitLicense}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-surface-200/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary">
            © {currentYear} Poyraz Avsever. {t.builtWith}{" "}
            <Icons.Heart className="w-4 h-4 inline text-red-500" /> {t.using}{" "}
            Next.js & Tailwind CSS
          </p>
          <div className="flex items-center gap-4 text-sm text-secondary">
            <a
              href="https://github.com/poyrazavsever/drape-switcher"
              target="_blank"
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <Icons.Star className="w-4 h-4" />
              {t.starOnGithub}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
