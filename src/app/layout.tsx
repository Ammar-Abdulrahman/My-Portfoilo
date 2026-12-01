import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Kufi_Arabic, Outfit, Poppins } from "next/font/google";
import Providers from "@Components/Providers";
import "@Styles/index.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const notoKufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kufi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ammar Abdulrahman | Front-End Engineer",
  description:
    "Front-End Engineer with 3 years of experience building production React, Next.js, and TypeScript applications across travel, recruitment, payments, and more.",
  icons: {
    icon: "/Logo.svg",
  },
  openGraph: {
    title: "Ammar Abdulrahman | Front-End Engineer",
    description:
      "React · Next.js · TypeScript specialist shipping responsive, accessible production interfaces.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1210" },
    { media: "(prefers-color-scheme: light)", color: "#f7faf8" },
  ],
};

const themeBootScript = `
(function(){
  try {
    var theme = JSON.parse(localStorage.getItem('portfolio-theme') || '{}');
    var palette = theme.palette === 'green' ? 'green' : 'blue';
    var mode = theme.mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-palette', palette);
    document.documentElement.setAttribute('data-mode', mode);
    var lang = localStorage.getItem('portfolio-lang') || 'en';
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  } catch (e) {
    document.documentElement.setAttribute('data-palette', 'blue');
    document.documentElement.setAttribute('data-mode', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-palette="blue"
      data-mode="dark"
      className={`${outfit.variable} ${dmSans.variable} ${poppins.variable} ${notoKufi.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
