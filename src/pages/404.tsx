import Link from "next/link";

import Seo from "@/components/seo";

export default function PageNotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col items-start justify-center pb-20">
      <Seo title="Page not found | Thimira Sadeesha" path="/404" />
      <h1 className="heading">Page not found</h1>
      <p className="mt-3 mb-8 text-lg text-soft">
        This page doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="button">
        Go to the home page
      </Link>
    </section>
  );
}
