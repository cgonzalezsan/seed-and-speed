export const form_link = `...on form_link {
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
}`;

export const portfolio_company_overview = `...on portfolio_company_overview {
  variation {
    ...on default {
      primary {
        ...primaryFields
      }
    }
  }
}`;

export const team_member_overview = `...on team_member_overview {
  variation {
    ...on default {
      primary {
        ...primaryFields
      }
    }
  }
}`;

export const news_overview_tag = `...on news_overview {
  variation {
    ...on default {
      items {
        ...itemsFields
        news_tag {
          ...on news_tag {
            ...news_tagFields
          }
        }
      }
    }
  }
}`;

export const portfolio_company_featured = `...on portfolio_company_featured {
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
}`;

export const blog_post_overview = `...on blog_post_overview {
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
}`;

export const jobs_overview = `...on jobs_overview {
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
}`;
