import { useEffect, useRef, useState } from "react";
import { MailIcon, XIcon } from "lucide-react";

import ContactForm from "@/components/contact-form";

const DIALOG_ID = "contact-dialog";

const openDialog = () =>
  (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.showModal();

/** Opens the dialog rendered once in _app. */
export function ContactButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openDialog}>
      <MailIcon aria-hidden className="h-5 w-5" />
      Send message
    </button>
  );
}

/** Round mail button in the corner, shown between the hero and the footer. */
export function FloatingContactButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    const update = () => {
      const footerTop = footer?.getBoundingClientRect().top ?? Infinity;
      setVisible(window.scrollY > 400 && footerTop > window.innerHeight - 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Send message"
      onClick={openDialog}
      className={`fixed right-5 bottom-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg transition-all duration-200 hover:scale-105 sm:right-8 sm:bottom-8 ${
        visible ? "" : "invisible translate-y-4 opacity-0"
      }`}
    >
      <MailIcon className="h-6 w-6" />
    </button>
  );
}

export default function ContactDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <dialog
      ref={ref}
      id={DIALOG_ID}
      aria-labelledby="contact-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-ground p-0 text-ink backdrop:bg-black/40 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="contact-title" className="text-2xl font-semibold">
            Send message
          </h2>
          <button
            type="button"
            aria-label="Close"
            className="-mr-2 p-2 text-soft transition-colors hover:text-ink"
            onClick={() => ref.current?.close()}
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>
        <ContactForm />
      </div>
    </dialog>
  );
}
