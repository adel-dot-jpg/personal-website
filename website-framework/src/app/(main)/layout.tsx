import type { Metadata } from "next";
import '../globals.css'
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { DM_Sans } from "next/font/google";
import PageTransitionManager from "../../../components/PageTransitionManager";
import { ThemeProvider } from 'next-themes';

const bodyFont = DM_Sans ({
  subsets: ["latin"],
  weight: "400",
})

export const metadata: Metadata = {
 title: "Art + Technology",
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#5a3f65' },
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true}>
          <PageTransitionManager/>
          <Navbar/>
          <div className={bodyFont.className}>
            <main className = "relative overflow-hidden load-in-transition">
              <div id='children-wrapper'>
                {children}
              </div>
            </main>
          </div>
          <Footer/>
        </ThemeProvider>
  );
}
