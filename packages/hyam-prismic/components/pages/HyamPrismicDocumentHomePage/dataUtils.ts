import { GetStaticProps } from "next";
import { createClient } from "root/prismicio";
import { addSlicesLinkedData } from "hyam-prismic/utils/graphQueriesUtils";
import { portfolio_company_featured } from "hyam-prismic/utils/graphQueriesSlices";
import { parseVimeoVideos } from "hyam-prismic/scripts/vimeo";

export const hyamPrismicDocumentHomePageGetStaticProps: GetStaticProps = async ({
  previewData,
  locale,
}) => {
  const client = createClient({ previewData });

  const document = await client.getSingle("home_page", { lang: locale });

  const pageWithLinkedData = await client.getSingle("home_page", {
    lang: locale,
    graphQuery: `
    {
      home_page {
        slices {
          ${portfolio_company_featured}
        }
      }
    }
  `,
  });
  await addSlicesLinkedData(document as any, pageWithLinkedData as any);

  await parseVimeoVideos(document);

  return {
    props: {
      document,
    },
  };
};
