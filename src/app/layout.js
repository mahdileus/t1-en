import "./globals.css";

export const metadata = {
  title: "Arian Tejarat Tivan | Custom Web Design, Development & SEO",
  description:
    "Arian Tejarat Tivan provides custom web design, professional development, SEO, and digital marketing services in Iran and worldwide.",
  keywords: [
    "Tivan",
    "web design",
    "web development",
    "WordPress website design",
    "SEO services",
    "Google ranking improvement",
    "digital marketing",
    "online advertising",
    "Laravel",
    "Next.js",
    "React",
    "Node.js",
  ],
  openGraph: {
    title: "Tivan | Web Design, SEO & Digital Marketing",
    description:
      "Grow your sales and strengthen your brand with Tivan's custom web design, professional development, SEO, and digital marketing services.",
    url: "https://t1w.ir",
    siteName: "Tivan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tivan | Web Design & SEO Services",
    description:
      "Custom website development, professional SEO, and digital advertising services by Tivan.",
  },
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
