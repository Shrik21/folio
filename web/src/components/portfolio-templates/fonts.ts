import {
  EB_Garamond,
  Figtree,
  Fraunces,
  IBM_Plex_Mono,
  JetBrains_Mono,
  Libre_Franklin,
  Manrope,
  Newsreader,
  Outfit,
  Playfair_Display,
  Source_Serif_4,
  Space_Grotesk,
  Syne,
} from "next/font/google";

// Template typefaces. preload is off so a font file only downloads when a
// template that uses it is actually rendered; the classes below just define
// the CSS variables that template themes reference (see lib/template-catalog).
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-playfair" });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-garamond" });
const grotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-mono" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-syne" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-outfit" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-fraunces" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-newsreader" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-figtree" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-manrope" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-source-serif" });
const franklin = Libre_Franklin({ subsets: ["latin"], display: "swap", preload: false, variable: "--tf-franklin" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", preload: false, variable: "--tf-plex" });

export const templateFontVariables = [playfair, garamond, grotesk, mono, syne, outfit, fraunces, newsreader, figtree, manrope, sourceSerif, franklin, plex]
  .map((font) => font.variable)
  .join(" ");
