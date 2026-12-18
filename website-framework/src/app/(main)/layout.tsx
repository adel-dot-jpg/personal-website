import type { Metadata } from "next";
import '../globals.css'
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { Kumbh_Sans, DM_Sans } from "next/font/google";
import PageTransitionManager from "../../../components/PageTransitionManager";
import Loading from "../../../components/Loading";
import { ThemeProvider } from 'next-themes';

const navFont = Kumbh_Sans ({
  subsets: ["latin"],
  weight: "200",
})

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
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true}>
          <PageTransitionManager/>
          <div className={navFont.className}>
          <Navbar/>
          </div>
          <div className={bodyFont.className}>
            <main className = "relative overflow-hidden load-in-transition">
              <div id='children-wrapper'>
                {children}
              </div>
            </main>
          </div>
          <Footer/>
        </ThemeProvider>
      </body>
  );
}
