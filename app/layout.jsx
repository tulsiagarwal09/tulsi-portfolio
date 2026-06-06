import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Tulsi Agarwal — Strategic Program Manager",
  description:
    "I scale organizations and build the narratives that drive them. Strategic Program Manager operating out of the CEO's office — organizational scaling, investor relations, and growth-stage execution.",
  keywords: [
    "Program Manager",
    "Founder's Office",
    "Investor Relations",
    "Organizational Scaling",
    "GTM Strategy",
    "Tulsi Agarwal",
  ],
  openGraph: {
    title: "Tulsi Agarwal — Strategic Program Manager",
    description:
      "I scale organizations and build the narratives that drive them.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="bg-[#fdfbf7] text-stone-800 antialiased">
        <div className="aurora" aria-hidden="true" />
        <div className="fixed inset-0 -z-10 grid-texture opacity-60" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
