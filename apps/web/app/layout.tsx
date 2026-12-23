import "./globals.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { name, tagline } from "../content/site";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: name, template: "%s | PV-HRO" },
  description: tagline,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-brand-cream bg-[radial-gradient(ellipse_at_100%_25%,#de511c08,transparent_45%)] [&::selection]:bg-brand-orange [&::selection]:text-white">
        <Header />
        <main
          id="main"
          className="[&_>_.wrap:not(.organisation-section):not(.donate-section)]:relative [&_>_.wrap:not(.organisation-section):not(.donate-section)]:isolate [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:content-[''] [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:absolute [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:-z-1 [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:top-0 [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:left-[min(0px,calc((1280px-100vw)/2))] [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:w-screen [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:h-90 [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:[background:radial-gradient(ellipse_at_95%_0,#de511c16,transparent_55%),linear-gradient(160deg,#e8ecf5,#faf7f2_85%)] [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:pointer-events-none [&_>_.wrap_>_header]:pb-8 [&_>_.wrap_>_header]:[border-bottom:1px_solid_var(--line)] [&_>_.wrap_>_h1:first-child]:pb-7 [&_>_.wrap_>_h1:first-child]:[border-bottom:1px_solid_var(--line)] [&_>_.wrap_>_h1:first-child::after]:bg-brand-orange [&_>_.wrap_>_h1:first-child::after]:rounded-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
