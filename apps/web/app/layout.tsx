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
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
