import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { profile } from "@/data/resume";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const description = `${profile.title} with 19+ years in .NET, cloud and distributed systems. ${profile.currentRole}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} — ${profile.title}`, template: `%s — ${profile.name}` },
  description,
  openGraph: { title: `${profile.name} — ${profile.title}`, description, type: "website", siteName: profile.name },
};

// Runs before first paint to avoid a light-mode flash
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-indigo-600 focus:p-3 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
          <p className="container-page muted text-sm">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </footer>
      </body>
    </html>
  );
}
