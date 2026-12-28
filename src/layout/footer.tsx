import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

import { ContactButton } from "@/components/contact-dialog";
import { siteMetadata } from "@/data/siteMetaData.mjs";

const LINKS = [
  { label: "GitHub", href: siteMetadata.github, icon: FaGithub },
  { label: "LinkedIn", href: siteMetadata.linkedin, icon: FaLinkedin },
  { label: "X", href: siteMetadata.twitter, icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="shell pb-8">
      <div className="flex flex-col items-center rounded-3xl px-6 py-16 text-center teal-block sm:py-24">
        <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Get in touch
        </h2>
        <p className="mt-5 text-lg">
          Send me a message, or write to{" "}
          <a
            href={`mailto:${siteMetadata.email}`}
            className="font-semibold underline underline-offset-4"
          >
            {siteMetadata.email}
          </a>
        </p>
        <ContactButton className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-lg font-semibold text-[hsl(183_65%_27%)] transition-transform hover:scale-[1.04] focus-visible:outline-white" />
      </div>
      <div className="mt-8 flex items-center justify-between gap-4 text-sm text-soft">
        <p>© {new Date().getFullYear()} Thimira Sadeesha</p>
        <ul className="-mr-2 flex">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="block p-2.5 transition-colors hover:text-accent"
              >
                <Icon className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
