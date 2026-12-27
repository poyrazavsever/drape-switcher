"use client";
import { Syntax } from "@/web/syntax";
import { ThemeSwitcher, useTheme } from "@/packages/theme-switcher/src";
import { useState, useContext } from "react";
import { Language } from "../site";
import { Example } from "@/web/shell";

type Mode = "buttons" | "dropdown" | "toggle";
export function SwitcherExample({ initial = "buttons" }: { initial?: Mode }) {
  const [variant, set] = useState<Mode>(initial);
  const { theme, resolvedTheme } = useTheme();
  const tr = useContext(Language) === "tr";
  const code =
    '"use client";\nimport { ThemeSwitcher } from "@drapeui/switcher";\n\n// Inside your ThemeProvider\nexport function ThemePicker() {\n  return <ThemeSwitcher variant="' +
    variant +
    '" />;\n}';
  return (
    <Example
      code={code}
      tr={tr}
      hint={
        tr
          ? "Seçtiğin tema tüm sayfaya uygulanır."
          : "Choose a theme to change the entire page."
      }
      controls={
        <select
          value={variant}
          aria-label={tr ? "Kontrol" : "Control"}
          onChange={(e) => set(e.target.value as Mode)}
        >
          <option value="buttons">{tr ? "Düğmeler" : "Buttons"}</option>
          <option value="dropdown">{tr ? "Açılır menü" : "Dropdown"}</option>
          <option value="toggle">{tr ? "Geçiş" : "Toggle"}</option>
        </select>
      }
    >
      <div className="switch-live">
        <ThemeSwitcher variant={variant} />
        <code>
          <Syntax code={'setTheme("' + theme + '")'} />
          {theme === "system" ? " → " + resolvedTheme : ""}
        </code>
      </div>
    </Example>
  );
}
