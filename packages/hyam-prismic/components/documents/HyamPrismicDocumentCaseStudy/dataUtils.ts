import _ from "lodash";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";

export const hyamPrismicDocumentCaseStudyGetStaticPaths: GetStaticPaths = async () => {
  const pages = await getAllMultiLang("case_study");
  const paths = getPathsMultiLang(pages);

  return { paths, fallback: true };
};

export const hyamPrismicDocumentCaseStudyGetStaticProps: GetStaticProps = async ({
  previewData,
  locale,
  params,
}) => {
  const client = createClient({ previewData });

  const uid = params?.uid as any as string;

  const case_study = await client.getByUID("case_study", uid, {
    lang: locale,
  });

  return {
    props: { document: case_study || null },
  };
};
