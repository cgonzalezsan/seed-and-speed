import _ from "lodash";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";

export const hyamPrismicDocumentJobPostGetStaticPaths: GetStaticPaths = async () => {
  const pages = await getAllMultiLang("job_post");
  const paths = getPathsMultiLang(pages);

  return { paths, fallback: false };
};

export const hyamPrismicDocumentJobPostGetStaticProps: GetStaticProps = async ({
  previewData,
  locale,
  params,
}) => {
  const client = createClient({ previewData });

  const uid = params?.uid as any as string;

  const job_post = await client.getByUID("job_post", uid, {
    lang: locale,
    fetchLinks: ["department.department"],
  });

  return {
    props: { document: job_post || null },
  };
};
