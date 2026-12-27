import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Digital Edge Technologies — Track | Trace | Protect",
  description:
    "End-to-end technology solutions for governments and enterprises: consultancy, networking, security printing, security as a service, surveillance, data and risk & compliance.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[#101820]">
        <style dangerouslySetInnerHTML={{ __html: "data-motion-starter,[style*=\"opacity: 0.001\"]{opacity:1}" }} />
        {children}</body>
    </html>
  );
}