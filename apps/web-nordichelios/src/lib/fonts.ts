import { Poppins } from "next/font/google";

/*
 * Font: Poppins for headings, body and UI (owner choice, 17 Dec 2026;
 * Proposed: departs from the brand kit's Montserrat + Inter pair and
 * replaces Manrope). next/font downloads the files at build time and
 * self-hosts them as WOFF2. Latin Extended covers ä, ö and å.
 * Poppins is not a variable font, so each weight the tokens use is loaded:
 * 400 (body), 500 (nav), 600 (buttons, section headings) and 700 (major
 * headings). Preloaded, because the H1 uses it.
 */
export const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});
