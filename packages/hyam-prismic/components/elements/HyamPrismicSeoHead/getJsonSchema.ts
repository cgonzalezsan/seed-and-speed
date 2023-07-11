import globalData from "data/globalData.json";
import { useRouter } from "next/router";

type GetJsonSchemaProps = {
  url: string;
  title: string;
  image: string;
};

const useSiteConfig = () => {
  const { locale = "en" } = useRouter();
  const langShort = locale.split("-")[0];

  type SiteConfig = typeof globalData.site_config.en;

  return (globalData?.site_config as any)?.[langShort] as SiteConfig;
};

export const getJsonSchema = (props: GetJsonSchemaProps) => {
  const siteConfig = useSiteConfig();

  const pagesSchema = ({ url, title, image }: GetJsonSchemaProps) => ({
    "@context": "http://www.schema.org",
    "@type": "WebPage",
    name: siteConfig?.company_name,
    primaryImageOfPage: image,
    url,
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: title,
          item: url,
        },
      ],
    },
  });

  return JSON.stringify(pagesSchema(props), null, 2);
};
