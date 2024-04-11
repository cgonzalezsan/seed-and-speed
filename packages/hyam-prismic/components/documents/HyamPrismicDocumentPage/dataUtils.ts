import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";
import {
  form_link,
  portfolio_company_overview,
  portfolio_company_featured,
  blog_post_overview,
  jobs_overview,
  team_member_overview,
  news_overview_tag,
} from "hyam-prismic/utils/graphQueriesSlices";
import { parseVimeoVideos } from "hyam-prismic/scripts/vimeo";

import {
  addPortfolioCompanySorting,
  addSlicesLinkedData,
  addTeamMemberSorting,
} from "hyam-prismic/utils/graphQueriesUtils";

export const hyamPrismicDocumentPageGetStaticPaths: GetStaticPaths = async () => {
  const pages = await getAllMultiLang("page");
  const paths = getPathsMultiLang(pages);

  return { paths, fallback: false };
};

export const hyamPrismicDocumentPageGetStaticProps: GetStaticProps = async ({
  previewData,
  locale,
  params,
}) => {
  const client = createClient({ previewData });
  const uid = params?.uid as any as string;

  const page = await client.getByUID("page", uid, { lang: locale });

  const pageWithLinkedData = await client.getByUID("page", uid, {
    lang: locale,
    graphQuery: `
    {
      page {
        slices {
          ${form_link}
          ${portfolio_company_overview}
          ${portfolio_company_featured}
          ${blog_post_overview}
          ${jobs_overview}
          ${team_member_overview}
          ${news_overview_tag}
        }
      }
    }
  `,
  });

  await addSlicesLinkedData(page, pageWithLinkedData);
  await addPortfolioCompanySorting(client, locale, page);
  await addTeamMemberSorting(client, locale, page);

  await parseVimeoVideos(page);

  return {
    props: { page },
  };
};
