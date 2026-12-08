import { EB_Garamond, JetBrains_Mono, Outfit, Playfair_Display, Space_Grotesk, Syne } from "next/font/google";

// Template typefaces. preload is off so a font file only downloads when a
// template that uses it is actually rendered; the classes below just define
// the CSS variables that template themes reference (see lib/template-catalog).
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-playfair" });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-garamond" });
const grotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-mono" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-syne" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-outfit" });

export const templateFontVariables = [playfair, garamond, grotesk, mono, syne, outfit].map((font) => font.variable).join(" ");
