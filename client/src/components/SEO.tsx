import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SITE_NAME = "Rock of Salvation Worldwide Ministry";
const SITE_URL = "https://rock-of-salvation-ministry.vercel.app"; // change this when you have your final domain

const SEO = ({
  title,
  description = "Rock of Salvation Worldwide Ministry — a Christ-centered church committed to spreading the Gospel, building lives, and serving our community.",
  image = "/og-image.jpg",
  url,
}: SEOProps) => {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  const canonicalUrl = url ? `${SITE_URL}${url}` : SITE_URL;

  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{pageTitle}</title>

      <meta name="description" content={description} />
      <meta
        name="google-site-verification"
        content="Xoj8l3chIUV0ucH5rWPDkc1f4qTGXIy2_AgdmVTJ39M"
      />

      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:type" content="website" />

      <meta property="og:title" content={pageTitle} />

      <meta property="og:description" content={description} />

      <meta property="og:url" content={canonicalUrl} />

      <meta property="og:site_name" content={SITE_NAME} />

      <meta property="og:image" content={imageUrl} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={pageTitle} />

      <meta name="twitter:description" content={description} />

      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

export default SEO;
