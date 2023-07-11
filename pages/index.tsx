import { GetStaticProps } from "next";
import { createClient } from "../prismicio";
import { HyamPrismicDocumentHomePage } from "hyam-prismic/components/pages";

export const getStaticProps: GetStaticProps = async ({ previewData, locale }) => {
  const client = createClient({ previewData });

  const document = await client.getSingle("home_page", { lang: locale });

  return {
    props: {
      document,
    },
  };
};

export default HyamPrismicDocumentHomePage;
