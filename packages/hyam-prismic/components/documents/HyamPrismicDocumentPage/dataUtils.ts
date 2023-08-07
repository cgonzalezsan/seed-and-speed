import _ from "lodash";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";

export const hyamPrismicDocumentPageGetStaticPaths: GetStaticPaths = async () => {
  const pages = await getAllMultiLang("page");
  const paths = getPathsMultiLang(pages);

  return { paths, fallback: true };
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
          ...on form_link {
            variation {
              ...on default {
                primary {
                  form_document {
                    ...on form {
                      slices {
                        ...on form_element {
                          variation {
                            ...on textInput {
                              primary {
                                ...primaryFields
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          ...on portfolio_company_overview {
            variation {
              ...on default {
                primary {
                  ...primaryFields
                }
              }
            }
          }
          ...on portfolio_company_featured {
            variation {
              ...on rows {
                primary {
                  ...primaryFields
                }
                items {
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
              }
              ...on carousel {
                primary {
                  ...primaryFields
                }
                items {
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
              }
            }
          }
          ...on blog_post_overview {
            variation {
              ...on default {
                primary {
                  ...primaryFields
                }
                items {
                  blog_post {
                    ...on blog_post {
                      feature_image
                      eyebrow_headline
                      headline
                      lead
                      publication_date
                      blog_category {
                        ...on blog_category {
                          ...blog_categoryFields
                        }
                      }
                      author {
                        ...on author {
                          ...authorFields
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          ...on jobs_overview {
            variation {
              ...on default {
                primary {
                  ...primaryFields
                }
                items {
                  job_post {
                    ...on job_post {
                      ...job_postFields
                      department {
                        ...on department {
                          ...departmentFields
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `,
  });

  let sorting = null as any;

  // NOTE: need to fetch portfolio_company_sorting separately becuase Prismic
  // has a 3 level depth nesting limit
  try {
    sorting = await client.getSingle("portfolio_company_sorting", {
      lang: locale,
      graphQuery: `
    {
      portfolio_company_sorting {
        portfolio_companies {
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
      }
    }
    `,
    });
  } catch (error) {
    // Ingnore if portfolio_company_sorting doesn't exist
  }

  // merge pageWithLinkedData into page
  _.each(page?.data?.slices, (slice, index) => {
    const id = slice.id;
    const linkedDataSlice = _.find(pageWithLinkedData?.data?.slices, (s) => s.id === id);
    if (!linkedDataSlice) return;

    page.data.slices[index] = linkedDataSlice;
  });

  // merge sorting field into portfolio_company_overview
  _.each(page?.data?.slices, (slice) => {
    if (slice.slice_type === "portfolio_company_overview") {
      slice.primary.sorting = sorting;
    }
  });

  return {
    props: { page },
  };
};
