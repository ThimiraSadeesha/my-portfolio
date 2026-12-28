import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "lucide-react";

import { siteMetadata } from "@/data/siteMetaData.mjs";
import logo from "@/public/static/favicon.png";

const ROUTES = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Projects", href: "/projects" },
];

const linkClass = "rounded-full px-3 py-2 transition-colors sm:px-4";

export default function Navbar() {
  const { pathname } = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-ground/90 py-3 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-3">
        <Link href="/" aria-label="Thimira Sadeesha, home" className="shrink-0">
          <Image src={logo} alt="" className="h-9 w-9 sm:h-10 sm:w-10" />
        </Link>
        <nav
          aria-label="Main"
          className="flex items-center rounded-full border border-line p-1 text-sm font-medium shadow-sm"
        >
          {ROUTES.map((route) => {
            const active = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={active ? "page" : undefined}
                className={`relative ${linkClass} ${active ? "text-on-accent" : "hover:text-accent"} ${route.href === "/" ? "hidden sm:block" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 350, damping: 32 }}
                  />
                )}
                <span className="relative">{route.title}</span>
              </Link>
            );
          })}
          <a
            href={siteMetadata.medium}
            target="_blank"
            rel="noreferrer"
            className={`${linkClass} hover:text-accent`}
          >
            Blog
          </a>
          <button
            type="button"
            aria-label="Switch between light and dark"
            className="p-2 text-accent sm:mx-1"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <SunIcon className="hidden h-4.5 w-4.5 dark:block" />
            <MoonIcon className="h-4.5 w-4.5 dark:hidden" />
          </button>
        </nav>
      </div>
    </header>
  );
}
