"use client";
import { CopyAction } from "@/web/shell";
import { useState } from "react";
import { Syntax } from "@/web/syntax";
import Link from "next/link";
import { Lang } from "@/landing/content";
import { useTheme } from "@/packages/theme-switcher/src";
import { Silk } from "../silk";
import { Icons } from "../icons";
export function Hero({ lang }: { lang: Lang }) {
  const { theme, setTheme } = useTheme();
  const tr = lang === "tr";
  const [code, setCode] = useState(false);
  const snippet = `"use client";
import { useTheme } from "@drapeui/switcher";

export function ThemeButton() {
  const { setTheme } = useTheme();
  return (
    <button onClick={() => setTheme("${theme}")}>
      ${theme}
    </button>
  );
}`;
  return (
    <section className="family-hero">
      <Silk />
      <div className="family-inner">
        <div>
          <span className="family-pill">Drape Switcher</span>
          <h1>
            {tr ? "Tek dokunuş." : "One switch."}
            <br />
            {tr ? "Her tema." : "Any theme."}
          </h1>
          <p>
            {tr
              ? "React uygulamana açık, koyu ve özel temalar ekle. Kullanıcının tercihini bir sonraki ziyareti için sakla."
              : "Switch between light, dark and custom themes in React. Remember each visitor’s preference across visits."}
          </p>
          <div className="family-links">
            <Link href="/docs">{tr ? "Dokümanlar" : "Explore docs"} →</Link>
            <Link href="/docs/examples">
              {tr ? "Örnekler" : "View examples"} ↗
            </Link>
          </div>
        </div>
        <div className="family-panel">
          <div className="family-bar">
            <i />
            <i />
            <i />
            switcher.drapeui.com
            <button
              className="dw-source"
              aria-pressed={code}
              onClick={() => setCode(!code)}
            >
              {code ? (tr ? "Önizleme" : "Preview") : tr ? "Kod" : "Code"}
            </button>
          </div>
          {code ? (
            <div className="dw-hero-code">
              <CopyAction value={snippet} />
              <pre>
                <Syntax code={snippet} />
              </pre>
            </div>
          ) : (
            <>
              <div className="family-demo">
                <small>{tr ? "Tema ayarları" : "Theme settings"}</small>
                <h2>{tr ? "Görünüm" : "Appearance"}</h2>
                <p>
                  {tr
                    ? "Sayfanın tamamında deneyin."
                    : "Choose a theme to apply it to this page."}
                </p>
                <div className="swatches">
                  {["light", "dark", "ocean"].map((name, i) => {
                    const Icon = [Icons.Sun, Icons.Moon, Icons.Waves][i];
                    return (
                      <button
                        onClick={() => setTheme(name)}
                        key={name}
                        aria-pressed={theme === name}
                      >
                        <span className={"swatch s-" + name}>
                          <i />
                          <i />
                          <i />
                        </span>
                        <strong>
                          <Icon className="size-4" />
                          {
                            (tr
                              ? ["Açık", "Koyu", "Okyanus"]
                              : ["Light", "Dark", "Ocean"])[i]
                          }
                        </strong>
                      </button>
                    );
                  })}
                </div>
                <code>
                  <Syntax code={'setTheme("' + theme + '")'} />
                </code>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
