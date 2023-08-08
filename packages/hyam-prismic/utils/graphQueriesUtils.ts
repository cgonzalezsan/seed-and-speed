import _ from "lodash";
import { portfolio_company_sorting, team_member_sorting } from "./graphQueriesDocuments";
import { Client } from "@prismicio/client";
import { AllDocumentTypes, PageDocument } from "root/.slicemachine/prismicio";

/**
 * Fetch portfolio_company_sorting and add it to portfolio_company_overview
 * slice
 */
export const addPortfolioCompanySorting = async (
  client: Client<AllDocumentTypes>,
  lang: string | undefined,
  page: PageDocument,
) => {
  let sorting = null as any;

  try {
    sorting = await client.getSingle("portfolio_company_sorting", {
      lang,
      graphQuery: portfolio_company_sorting,
    });

    // merge sorting field into portfolio_company_overview
    _.each(page?.data?.slices, (slice) => {
      if (slice.slice_type === "portfolio_company_overview") {
        slice.primary.sorting = sorting;
      }
    });
  } catch (error) {
    // Ingnore if portfolio_company_sorting doesn't exist
  }
};

/**
 * Fetch team_member_sorting and add it to team_member_overview
 * slice
 */
export const addTeamMemberSorting = async (
  client: Client<AllDocumentTypes>,
  lang: string | undefined,
  page: PageDocument,
) => {
  let sorting = null as any;

  try {
    sorting = await client.getSingle("team_member_sorting", {
      lang,
      graphQuery: team_member_sorting,
    });

    // merge sorting field into team_member_overview
    _.each(page?.data?.slices, (slice) => {
      if (slice.slice_type === "team_member_overview") {
        slice.primary.sorting = sorting;
      }
    });
  } catch (error) {
    // Ingnore if team_member_sorting doesn't exist
  }
};

export const addSlicesLinkedData = async (
  page: PageDocument,
  pageWithLinkedData: PageDocument,
) => {
  // merge pageWithLinkedData into page
  _.each(page?.data?.slices, (slice, index) => {
    const id = slice.id;
    const linkedDataSlice = _.find(pageWithLinkedData?.data?.slices, (s) => s.id === id);
    if (!linkedDataSlice) return;

    page.data.slices[index] = linkedDataSlice;
  });
};
