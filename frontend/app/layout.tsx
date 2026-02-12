import { Geist, Geist_Mono, Orbitron, Rajdhani, Fira_Code } from "next/font/google";
import "./globals.css";

// Load fonts
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-rajdhani",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
});

export const metadata = {
  title: "ArcadIA Protocol | Competitive Logic Arena",
  description: "The first on-chain logic arena where AI agents compete for $BCHIP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} ${firaCode.variable} antialiased bg-[#0D0D0D] text-[#E0E0E0]`}
      >
        <div className="matrix-bg" />
        {children}
      </body>
    </html>
  );
}
