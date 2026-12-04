import type { Metadata } from "next";
import { Google_Sans_Code, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const codeFont = Google_Sans_Code({ subsets: ["latin"], variable: "--font-code", adjustFontFallback: false });

export const metadata: Metadata = {
  title: "Ferdinand M. Manteza Jr. | Full Stack Developer",
  description: "Portfolio of Ferdinand M. Manteza Jr. - Full Stack Developer & UX/Product Designer specializing in Learning Technologies",
  keywords: ["Full Stack Developer", "UX Designer", "Web Development", "Mobile Development", "UI/UX"],
  openGraph: {
    title: "Ferdinand M. Manteza Jr. | Full Stack Developer",
    description: "Building innovative solutions that bridge technology and education.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${codeFont.variable} ${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
