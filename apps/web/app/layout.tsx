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
      <body className="[background:var(--cream)]! [background-image:radial-gradient(_ellipse_at_100%_25%,_#de511c08,_transparent_45%_)]! [&::selection]:bg-[#de511c]! [&::selection]:text-[#fff]!">
        <Header />
        <main
          id="main"
          className="[&_>_.wrap:not(.organisation-section):not(.donate-section)]:relative! [&_>_.wrap:not(.organisation-section):not(.donate-section)]:isolate! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:[content:'']! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:absolute! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:-z-1! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:top-0! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:left-[min(0px,_calc((1280px_-_100vw)_/_2))]! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:w-[100vw]! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:h-90! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:[background:radial-gradient(ellipse_at_95%_0,_#de511c16,_transparent_55%),_linear-gradient(160deg,_#e8ecf5,_#faf7f2_85%)]! [&_>_.wrap:not(.organisation-section):not(.donate-section)::before]:pointer-events-none! [&_>_.wrap_>_header]:pb-8! [&_>_.wrap_>_header]:[border-bottom:1px_solid_var(--line)]! [&_>_.wrap_>_h1:first-child]:pb-7! [&_>_.wrap_>_h1:first-child]:[border-bottom:1px_solid_var(--line)]! [&_>_.wrap_>_h1:first-child::after]:[background:var(--orange)]! [&_>_.wrap_>_h1:first-child::after]:rounded-[0]!"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
