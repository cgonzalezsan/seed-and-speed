export const portfolio_company_sorting = `{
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
}`;

export const team_member_sorting = `{
  team_member_sorting {
    team_members {
      team_member {
        ...team_memberFields
      }
    }
  }
}`;
