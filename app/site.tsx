"use client";
import { createContext, useState } from "react";
import type { Lang } from "@/landing/content";
import { useTheme } from "@/packages/theme-switcher/src";
import { Shell } from "@/web/shell";
export const Language = createContext<Lang>("en");
const groups = [
  {
    label: "Get started",
    items: [
      { title: "Overview", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
    ],
  },
  {
    label: "Guides",
    items: [
      { title: "Define themes", href: "/docs/themes" },
      { title: "Theme provider", href: "/docs/provider" },
      { title: "useTheme", href: "/docs/hook" },
      { title: "Tailwind CSS", href: "/docs/tailwind" },
    ],
  },
  {
    label: "Examples",
    items: [{ title: "Live playground", href: "/docs/examples" }],
  },
  {
    label: "Reference",
    items: [{ title: "API reference", href: "/docs/api" }],
  },
];
export function Site({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  const { theme, setTheme } = useTheme();
  return (
    <Language.Provider value={lang}>
      <Shell
        site={{
          id: "switcher",
          locale: lang,
          home: "/",
          start: "/docs/installation",
          theme,
          chooseTheme: setTheme,
          groups,
          resources: groups[1].items,
          tabs: [
            { title: "Documentation", href: "/docs" },
            {
              title: lang === "tr" ? "Örnekler" : "Examples",
              href: "/docs/examples",
            },
            { title: "API reference", href: "/docs/api" },
          ],
          language: (
            <button onClick={() => set(lang === "en" ? "tr" : "en")}>
              {lang === "en" ? "TR" : "EN"}
            </button>
          ),
        }}
      >
        {children}
      </Shell>
    </Language.Provider>
  );
}
