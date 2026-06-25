import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "YOUBEE – Creator Management & Growth Agency",
  description: "YOUBEE helps creators grow faster with content strategy, production, sponsorships, and creator management. From Creator to Brand. From Content to Empire.",
  keywords: "creator management, youtube growth, content strategy, influencer management, brand partnerships, video editing",
  openGraph: {
    title: "YOUBEE – Creator Management & Growth Agency",
    description: "From Creator to Brand. From Content to Empire.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
