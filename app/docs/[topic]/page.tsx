"use client";
import { Syntax } from "@/web/syntax";
import { SwitcherExample } from "../SwitcherExample";
import { ArticleHeader } from "@/web/shell";
import { useContext, useState } from "react";
import { useParams, notFound } from "next/navigation";
import { Language } from "@/app/site";
import { Showcase } from "@/components/sections/Showcase";
import { Icons } from "@/components/icons";
export default function Topic() {
  const { topic } = useParams<{ topic: string }>();
  const lang = useContext(Language);
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  switch (topic) {
    case "examples":
      return <Showcase lang={lang} />;
    case "installation":
      return (
        <section className="mb-16">
          <ArticleHeader
            title="Installation"
            description="Add Drape Switcher to your React app."
          />
          <SwitcherExample initial="buttons" />
          <CodeBlock
            id="install"
            language="bash"
            code="npm install @drapeui/switcher"
            copied={copied}
            onCopy={copyToClipboard}
          />
        </section>
      );
    case "themes":
      return (
        <section className="mb-16">
          <ArticleHeader
            title="Define Your Themes"
            description="Create a themes configuration file with your color tokens. Each theme can have nested color palettes."
          />
          <SwitcherExample initial="buttons" />
          <CodeBlock
            id="themes"
            language="typescript"
            filename="themes.ts"
            code={`import { ThemesConfig } from '@drapeui/switcher';

export const themes: ThemesConfig = {
  light: {
    name: 'light',
    type: 'light',
    colors: {
      background: '#ffffff',
      foreground: '#0f172a',
      primary: {
        DEFAULT: '#3b82f6',
        foreground: '#ffffff',
        50: '#eff6ff',
        500: '#3b82f6',
        600: '#2563eb',
      },
      secondary: {
        DEFAULT: '#64748b',
        foreground: '#ffffff',
      },
      surface: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
      },
    },
  },
  dark: {
    name: 'dark',
    type: 'dark',
    colors: {
      background: '#020617',
      foreground: '#f8fafc',
      primary: {
        DEFAULT: '#60a5fa',
        foreground: '#0f172a',
        // ... other shades
      },
      // ... other colors
    },
  },
};`}
            copied={copied}
            onCopy={copyToClipboard}
          />
        </section>
      );
    case "provider":
      return (
        <section className="mb-16">
          <ArticleHeader
            title="Wrap Your App"
            description="Add the ThemeProvider to your root layout. For Next.js, this goes in your layout.tsx file."
          />
          <SwitcherExample initial="dropdown" />
          <CodeBlock
            id="provider"
            language="tsx"
            filename="app/layout.tsx"
            code={`import { ThemeProvider } from '@drapeui/switcher';
import { themes } from './themes';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          themes={themes}
          defaultTheme="light"
          enableStorage={true}
          enableSystem={true}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}`}
            copied={copied}
            onCopy={copyToClipboard}
          />
        </section>
      );
    case "hook":
      return (
        <section className="mb-16">
          <ArticleHeader
            title="Use the Hook"
            description="Access theme state and controls anywhere in your app using the useTheme hook."
          />
          <SwitcherExample initial="toggle" />
          <CodeBlock
            id="hook"
            language="tsx"
            filename="components/ThemeButton.tsx"
            code={`'use client';
import { useTheme } from '@drapeui/switcher';

export function ThemeButton() {
  const { theme, setTheme, toggleTheme, themes } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>

      {/* Switch to specific theme */}
      <button onClick={() => setTheme('dark')}>
        Dark Mode
      </button>

      {/* Cycle through themes */}
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

      {/* List all themes */}
      {themes.map(t => (
        <button key={t} onClick={() => setTheme(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}`}
            copied={copied}
            onCopy={copyToClipboard}
          />
        </section>
      );
    case "tailwind":
      return (
        <section className="mb-16">
          <ArticleHeader
            title="Tailwind CSS v4 Integration"
            description="Map CSS variables to Tailwind's theme in your globals.css file."
          />
          <SwitcherExample initial="buttons" />
          <CodeBlock
            id="tailwind"
            language="css"
            filename="globals.css"
            code={`@import "tailwindcss";

@theme {
  --color-background: var(--color-background);
  --color-foreground: var(--color-foreground);

  --color-primary: var(--color-primary-DEFAULT);
  --color-primary-foreground: var(--color-primary-foreground);
  --color-primary-50: var(--color-primary-50);
  --color-primary-500: var(--color-primary-500);
  --color-primary-600: var(--color-primary-600);

  --color-surface-50: var(--color-surface-50);
  --color-surface-100: var(--color-surface-100);
  --color-surface-200: var(--color-surface-200);
}

@layer base {
  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    transition: background-color 0.3s, color 0.3s;
  }
}`}
            copied={copied}
            onCopy={copyToClipboard}
          />
        </section>
      );
    case "api":
      return (
        <section className="mb-16">
          <ArticleHeader
            title="API Reference"
            description="Explore the ThemeProvider props and useTheme return values."
          />

          {/* ThemeProvider Props */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              ThemeProvider Props
            </h3>
            <div className="rounded-xl border border-surface-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface-50">
                  <tr>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Prop
                    </th>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Type
                    </th>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Default
                    </th>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-200">
                  <tr>
                    <td className="p-4 font-mono text-primary">themes</td>
                    <td className="p-4 font-mono text-secondary">
                      ThemesConfig
                    </td>
                    <td className="p-4 text-secondary">required</td>
                    <td className="p-4 text-secondary">
                      Theme configurations object
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">defaultTheme</td>
                    <td className="p-4 font-mono text-secondary">string</td>
                    <td className="p-4 text-secondary">"light"</td>
                    <td className="p-4 text-secondary">Initial theme name</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">
                      enableStorage
                    </td>
                    <td className="p-4 font-mono text-secondary">boolean</td>
                    <td className="p-4 text-secondary">true</td>
                    <td className="p-4 text-secondary">
                      Persist theme to localStorage
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">enableSystem</td>
                    <td className="p-4 font-mono text-secondary">boolean</td>
                    <td className="p-4 text-secondary">true</td>
                    <td className="p-4 text-secondary">
                      Detect system color scheme
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">selector</td>
                    <td className="p-4 font-mono text-secondary">string</td>
                    <td className="p-4 text-secondary">":root"</td>
                    <td className="p-4 text-secondary">
                      CSS selector for scoped themes
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* useTheme Return */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              useTheme() Returns
            </h3>
            <div className="rounded-xl border border-surface-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface-50">
                  <tr>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Property
                    </th>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Type
                    </th>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-200">
                  <tr>
                    <td className="p-4 font-mono text-primary">theme</td>
                    <td className="p-4 font-mono text-secondary">string</td>
                    <td className="p-4 text-secondary">Current theme name</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">
                      resolvedTheme
                    </td>
                    <td className="p-4 font-mono text-secondary">string</td>
                    <td className="p-4 text-secondary">
                      Actual theme (resolves "system")
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">setTheme</td>
                    <td className="p-4 font-mono text-secondary">
                      (name: string) =&gt; void
                    </td>
                    <td className="p-4 text-secondary">Set theme by name</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">toggleTheme</td>
                    <td className="p-4 font-mono text-secondary">
                      () =&gt; void
                    </td>
                    <td className="p-4 text-secondary">Cycle to next theme</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">themes</td>
                    <td className="p-4 font-mono text-secondary">string[]</td>
                    <td className="p-4 text-secondary">
                      Available theme names
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-mono text-primary">systemTheme</td>
                    <td className="p-4 font-mono text-secondary">
                      "light" | "dark"
                    </td>
                    <td className="p-4 text-secondary">System preference</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      );
    default:
      return notFound();
  }
}
function CodeBlock({
  id,
  language,
  filename,
  code,
  copied,
  onCopy,
}: {
  id: string;
  language: string;
  filename?: string;
  code: string;
  copied: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="group rounded-xl overflow-hidden border border-surface-200 bg-[#0d1117]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
          </div>
          {filename && (
            <span className="text-xs text-slate-400 font-mono">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 uppercase font-bold">
            {language}
          </span>
          <button
            onClick={() => onCopy(code, id)}
            className="p-1.5 rounded-md hover:bg-white/5 transition-colors"
          >
            {copied === id ? (
              <Icons.Check className="w-4 h-4 text-green-500" />
            ) : (
              <Icons.Copy className="w-4 h-4 text-slate-400 hover:text-white" />
            )}
          </button>
        </div>
      </div>
      {/* Code */}
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm font-mono leading-relaxed">
          <code className="text-slate-300">
            <Syntax code={code} lang={language} dark />
          </code>
        </pre>
      </div>
    </div>
  );
}
