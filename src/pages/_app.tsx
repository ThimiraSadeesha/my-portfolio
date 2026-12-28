import type { AppProps } from "next/app";
import { Montserrat } from "next/font/google";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";

import ContactDialog, {
  FloatingContactButton,
} from "@/components/contact-dialog";
import Footer from "@/layout/footer";
import Navbar from "@/layout/navbar";
import "@/styles/globals.css";

const montserrat = Montserrat({ subsets: ["latin"] });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system">
      <style jsx global>{`
        :root {
          --font-montserrat: ${montserrat.style.fontFamily};
        }
      `}</style>
      <MotionConfig reducedMotion="user">
        <Navbar />
        <main>
          <Component {...pageProps} />
        </main>
        <Footer />
        <FloatingContactButton />
        <ContactDialog />
      </MotionConfig>
    </ThemeProvider>
  );
}
