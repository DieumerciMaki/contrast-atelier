import "./style.css";
export const metadata = {
 title: "Contrast Atelier · Color and accessibility",
 description: "Pick two colors and preview them together. Get the contrast ratio, the WCAG text thresholds and a CSS snippet you can copy.",
 alternates: { canonical: "https://dieumercimaki.github.io/contrast-atelier/" },
};
export const viewport = { themeColor: "#f7f0f6" };
export default function Layout({ children }) {
 return <html lang="en"><body>{children}</body></html>;
}
