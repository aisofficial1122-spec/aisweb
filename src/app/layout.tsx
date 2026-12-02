import type { Metadata } from "next";
import "./globals.css";
import { getSettings } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GlobalChrome } from "@/components/GlobalChrome";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ambition International School | Knowledge Beyond Boundaries (CBSE)",
  description:
    "Ambition International School, Meerut-Bijnor Road, Behsuma, Meerut (CBSE Affiliation No. 2132294). Smart Digital Classrooms, Composite Science & IT Labs, Nursery to Class XII.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html lang="en">
      <body className="font-sans antialiased text-slate-900 bg-white min-h-screen flex flex-col">
        <GlobalChrome phonePrimary={settings.phonePrimary} />
        <Navbar settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
