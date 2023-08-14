import _ from "lodash";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";

export const hyamPrismicDocumentBlogPostGetStaticPaths: GetStaticPaths = async () => {
  const pages = await getAllMultiLang("blog_post");
  const paths = getPathsMultiLang(pages);

  return { paths, fallback: false };
};

export const hyamPrismicDocumentBlogPostGetStaticProps: GetStaticProps = async ({
  previewData,
  locale,
  params,
}) => {
  const client = createClient({ previewData });

  const uid = params?.uid as any as string;

  const blog_post = await client.getByUID("blog_post", uid, {
    lang: locale,
    fetchLinks: [
      "author.first_name",
      "author.last_name",
      "author.avatar",
      "blog_category.blog_category",
    ],
  });

  return {
    props: { document: blog_post || null },
  };
};
