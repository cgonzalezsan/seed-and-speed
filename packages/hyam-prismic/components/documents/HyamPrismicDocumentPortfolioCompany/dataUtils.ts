import _ from "lodash";
import { PortfolioCompanyDocument } from ".slicemachine/prismicio";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";
import { HyamPrismicDocumentPortfolioCompanyProps } from "./HyamPrismicDocumentPortfolioCompany";

export const hyamPrismicDocumentPortfolioCompanyGetStaticPaths: GetStaticPaths =
  async () => {
    const pages = await getAllMultiLang("portfolio_company");
    const paths = getPathsMultiLang(pages);

    return { paths, fallback: false };
  };

export const hyamPrismicDocumentPortfolioCompanyGetStaticProps: GetStaticProps<
  HyamPrismicDocumentPortfolioCompanyProps
> = async ({ previewData, locale, params }) => {
  const client = createClient({ previewData });

  const uid = params?.uid as any as string;

  const portfolio_company = await client.getByUID("portfolio_company", uid, {
    lang: locale,
    graphQuery: `
    {
      portfolio_company {
        ...portfolio_companyFields
        phase_tags {
          phase_tag {
            ...phase_tagFields
          }
        }
        industry_sector_tags {
          industry_sector_tag {
            ...industry_sector_tagFields
          }
        }
      }
    }
    `,
  });

  const portfolio_company_sorting = await client.getSingle("portfolio_company_sorting", {
    lang: locale,
    graphQuery: `
    {
      portfolio_company_sorting {
        portfolio_companies {
          portfolio_company {
            ...portfolio_companyFields
          }
        }
      }
    }
    `,
  });

  const sortedCompanies = _.map(
    portfolio_company_sorting.data.portfolio_companies,
    (c) => {
      const company = (c as any)?.portfolio_company as PortfolioCompanyDocument;

      return {
        url: company?.url || "",
        uid: company?.uid || "",
        image: company?.data?.hero_image || null,
        id: company?.id || "",
        type: company?.type || "",
        tags: company?.tags || [],
        lang: company?.lang || "",
        link_type: (company as any).link_type || null,
        title: company?.data?.company_name || "",
        role: "",
      };
    },
  );

  const index = _.findIndex(sortedCompanies, (c) => c.uid === uid);

  const indexPrev = (index - 1 + sortedCompanies.length) % sortedCompanies.length;
  const indexNext = (index + 1) % sortedCompanies.length;

  const prevPage = sortedCompanies[indexPrev];
  const nextPage = sortedCompanies[indexNext];

  return {
    props: {
      document: portfolio_company || null,
      nextPage,
      prevPage,
    },
  };
};
