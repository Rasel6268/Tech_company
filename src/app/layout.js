import { Manrope, Inter, Geist_Mono, Sacramento } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeProvider";
import { MotionProvider } from "@/components/Motion/MotionPrimitives";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-sacramento",
  display: "swap",
});

export const metadata = {
  title: "QuisitiveTech | Software Development & Digital Transformation Agency",
  description:
    "QuisitiveTech builds innovative software, AI-driven applications, scalable cloud solutions, and enterprise digital products to transform your business.",
  keywords: [
    "software agency",
    "web development",
    "mobile apps",
    "AI integration",
    "cloud solutions",
    "QuisitiveTech",
  ],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${inter.variable} ${geistMono.variable} ${sacramento.variable} antialiased`}
      >
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
