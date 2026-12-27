import { SwitcherExample } from "./SwitcherExample";
import Overview from "@/web/overview";
export default function Docs() {
  return (
    <Overview
      title="Drape Switcher docs"
      description="Set up light, dark and custom themes in React and remember each visitor’s choice."
      pkg="@drapeui/switcher"
      groups={[
        {
          title: "Get started",
          links: [
            [
              "Installation",
              "Add the package to your React app.",
              "/docs/installation",
            ],
            [
              "Define themes",
              "Pair colors with light and dark modes.",
              "/docs/themes",
            ],
            [
              "Theme provider",
              "Share themes across your app.",
              "/docs/provider",
            ],
          ],
        },
        {
          title: "Customize",
          links: [
            [
              "useTheme",
              "Read the active theme and switch modes.",
              "/docs/hook",
            ],
            [
              "Tailwind CSS",
              "Connect utility classes to theme colors.",
              "/docs/tailwind",
            ],
            [
              "Examples",
              "Try the controls in a live preview.",
              "/docs/examples",
            ],
          ],
        },
      ]}
    >
      <SwitcherExample />
    </Overview>
  );
}
