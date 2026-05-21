import "./globals.css";
import { Inter, Dancing_Script } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
});

export const metadata = {
  title: "Romantic Letter",
  description: "A beautiful animated romantic letter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dancingScript.variable} font-sans bg-gradient-to-br from-pink-100 to-rose-100 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
