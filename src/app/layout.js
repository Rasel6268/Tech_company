import { Geist, Geist_Mono,Sacramento  } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeProvider";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const sacramento = Sacramento({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-sacramento',
})

export const metadata = {
  title: "QuisitiveTech | Software Development & Digital Transformation Agency",
  description: "QuisitiveTech builds innovative software, AI-driven applications, scalable cloud solutions, and enterprise digital products to transform your business.",
  keywords: ["software agency", "web development", "mobile apps", "AI integration", "cloud solutions", "QuisitiveTech"],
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
        className={`${geistSans.variable} ${geistMono.variable} ${sacramento.variable} antialiased`}
      >
       <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
