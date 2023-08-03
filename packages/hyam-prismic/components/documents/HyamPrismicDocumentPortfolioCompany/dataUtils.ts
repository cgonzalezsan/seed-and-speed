import _ from "lodash";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";

export const hyamPrismicDocumentPortfolioCompanyGetStaticPaths: GetStaticPaths =
  async () => {
    const pages = await getAllMultiLang("portfolio_company");
    const paths = getPathsMultiLang(pages);

    return { paths, fallback: true };
  };

export const hyamPrismicDocumentPortfolioCompanyGetStaticProps: GetStaticProps = async ({
  previewData,
  locale,
  params,
}) => {
  const client = createClient({ previewData });

  const uid = params?.uid as any as string;

  const portfolio_company = await client.getByUID("portfolio_company", uid, {
    lang: locale,
  });

  return {
    props: { document: portfolio_company || null },
  };
};
