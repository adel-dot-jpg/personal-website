import type { Metadata } from "next";
import '../../globals.css'
import { DM_Sans } from "next/font/google";
import PageTransitionManager from "../../../../components/PageTransitionManager";
import Loading from "../../../../components/Loading";

const bodyFont = DM_Sans ({
  subsets: ["latin"],
  weight: "400",
})

export const metadata: Metadata = {
  title: "Resume",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <PageTransitionManager/>
      <div className={bodyFont.className}>
        <main className = "relative overflow-hidden load-in-transition">
          <div id='loading'><Loading/></div>
          <div id='children-wrapper'>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
