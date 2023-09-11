import _ from "lodash";
import { TeamMemberDocument } from ".slicemachine/prismicio";
import { GetStaticProps, GetStaticPaths } from "next";
import { createClient } from "root/prismicio";
import { getAllMultiLang, getPathsMultiLang } from "hyam-prismic/utils/prismicData";
import { HyamPrismicDocumentTeamMemberProps } from "./HyamPrismicDocumentTeamMember";

export const hyamPrismicDocumentTeamMemberGetStaticPaths: GetStaticPaths = async () => {
  const pages = await getAllMultiLang("team_member");
  const paths = getPathsMultiLang(pages);

  return { paths, fallback: false };
};

export const hyamPrismicDocumentTeamMemberGetStaticProps: GetStaticProps<
  HyamPrismicDocumentTeamMemberProps
> = async ({ previewData, locale, params }) => {
  const client = createClient({ previewData });

  const uid = params?.uid as any as string;

  const team_member = await client.getByUID("team_member", uid, {
    lang: locale,
    graphQuery: `
    {
      team_member {
        ...team_memberFields
      }
    }
    `,
  });

  const team_member_sorting = await client.getSingle("team_member_sorting", {
    lang: locale,
    graphQuery: `
    {
      team_member_sorting {
        team_members {
          team_member {
            ...team_memberFields
          }
        }
      }
    }
    `,
  });

  const sortedMembers = _.map(team_member_sorting.data.team_members, (c) => {
    const member = (c as any)?.team_member as TeamMemberDocument;

    const title = member?.data?.first_name + " " + member?.data?.last_name;

    return {
      url: member?.url || "",
      uid: member?.uid || "",
      image: member?.data?.profile_image,
      id: member?.id || "",
      type: member?.type || "",
      tags: member?.tags || [],
      lang: member?.lang || "",
      link_type: (member as any)?.link_type,
      title: title || "",
      role: member?.data?.role || "",
    };
  });

  const index = _.findIndex(sortedMembers, (c) => c.uid === uid);

  const indexPrev = (index - 1 + sortedMembers.length) % sortedMembers.length;
  const indexNext = (index + 1) % sortedMembers.length;

  const prevPage = sortedMembers[indexPrev];
  const nextPage = sortedMembers[indexNext];

  return {
    props: {
      document: team_member || null,
      nextPage,
      prevPage,
    },
  };
};
