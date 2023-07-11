import _ from "lodash";
import { urlJoin } from "hyam-core/utils/urlJoin";
import NextHead from "next/head";
import * as prismicH from "@prismicio/helpers";
import { AnyPageDocument } from "hyam-prismic/types";
import { getJsonSchema } from "./getJsonSchema";

export type HyamPrismicSeoHeadProps = {
  page: AnyPageDocument;
  defaultLanguage: string;
};

const rootUrl = `https://www.${process.env.NEXT_PUBLIC_DOMAIN_URL}`;

type GetUrlProps = { root: string; lang: string; url?: string; defaultLang: string };
const getUrl = ({ root, lang, url, defaultLang }: GetUrlProps) => {
  if (lang === defaultLang) return urlJoin(root, url);

  return urlJoin(root, lang, url);
};

export const HyamPrismicSeoHead = (props: HyamPrismicSeoHeadProps) => {
  const { page, defaultLanguage } = props;
  if (!page?.data) {
    console.error("___ SEO no page.data", page);
    return null;
  }

  const { data, alternate_languages, url, lang } = page;

  const meta_image = data?.meta_image;
  const meta_title = data?.meta_title || "";
  const meta_description = data?.meta_description || "";
  const [shortLang] = lang.split("-");
  const [shortDefaultLang] = defaultLanguage.split("-");

  const metaImageSrc =
    prismicH.asImageSrc(meta_image, {
      w: 1200,
    }) || "";

  const canonicalUrl = getUrl({
    root: rootUrl,
    lang: shortLang,
    url,
    defaultLang: shortDefaultLang,
  });

  return (
    <NextHead>
      <title>{meta_title}</title>
      <meta name="description" content={meta_description} />
      <meta name="viewport" content="initial-scale=1, width=device-width" />
      <meta property="og:image" content={metaImageSrc} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={meta_title} />
      <meta property="og:type" content="website" />
      <meta property="og:description" content={meta_description} />
      <meta property="og:locale" content={shortLang} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta_title} />
      <meta name="twitter:description" content={meta_description} />
      <meta name="twitter:image" content={metaImageSrc} />
      <script type="application/ld+json">
        {getJsonSchema({
          url: canonicalUrl,
          title: meta_title,
          image: metaImageSrc,
        })}
      </script>
      <link rel="canonical" href={canonicalUrl} />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="og:url" content={canonicalUrl} />
      <link rel="alternate" hrefLang={shortLang} href={canonicalUrl} />;
      {_.map(alternate_languages, (altLang, key) => {
        const [altShortLang] = altLang.lang.split("-");
        const altLangHref = getUrl({
          root: rootUrl,
          lang: altShortLang,
          url: altLang?.uid,
          defaultLang: shortDefaultLang,
        });

        return (
          <link key={key} rel="alternate" hrefLang={altShortLang} href={altLangHref} />
        );
      })}
    </NextHead>
  );
};
