import Head from "next/head";

import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Seo({
  title = siteMetadata.title,
  description = siteMetadata.description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
}) {
  const url = `${siteMetadata.siteUrl}${path}`;
  const image = `${siteMetadata.siteUrl}${siteMetadata.socialImage}`;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteMetadata.siteName} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta
        property="og:image:alt"
        content="Thimira Sadeesha, Forward Deployed Software Engineer"
      />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
