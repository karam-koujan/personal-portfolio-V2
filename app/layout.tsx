import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Rubik } from "next/font/google";
import "../styles/globals.css";
import StyledComponentsRegistry from "./registry";
import { ThemeProvider } from "../components/common/dark-light-mode/themeContext";
import Analytics from "../components/common/analytics";
import { websiteMetaData } from "../data/config";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(websiteMetaData.url),
  icons: {
    icon: "/favicon.ico",
  },
  other: {
    "darkreader-lock": "true",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("color-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var r=document.documentElement;r.classList.remove(t==="dark"?"light":"dark");r.classList.add(t)}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={rubik.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="bg-color-white dark:bg-color-primary transition-all"
        suppressHydrationWarning
      >
        <StyledComponentsRegistry>
          <ThemeProvider>
            <Analytics />
            {children}
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
