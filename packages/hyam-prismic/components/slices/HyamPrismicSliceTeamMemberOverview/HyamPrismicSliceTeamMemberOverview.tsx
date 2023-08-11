import { TeamMemberOverviewSlice, TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceTeamMemberOverviewStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicLink } from "hyam-prismic/components/elements";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RefObject, useRef } from "react";

export type HyamPrismicSliceTeamMemberOverviewProps = {
  slice: TeamMemberOverviewSlice;
  styles?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
};

function animationSettings(ref: RefObject<HTMLElement>) {
  //Easing
  const easingCustom = { stiffness: 15, mass: 1, damping: 10 };
  const easingCustom2 = { stiffness: 20, mass: 2, damping: 10 };

  //Smooth the Easing
  const { scrollYProgress } = useScroll({ target: ref });
  const smoothEasing = useSpring(scrollYProgress, easingCustom);
  const smoothEasing2 = useSpring(scrollYProgress, easingCustom2);

  //Desktop Animation
  const yFirstCol = useTransform(smoothEasing, [0, 1], ["70px", "0px"]);
  const ySecondCol = useTransform(smoothEasing, [0, 1], ["200px", "0px"]);
  const yThirdCol = useTransform(smoothEasing2, [0, 1], ["70px", "0px"]);

  //Mobile Animation
  const yMobileFirstCol = useTransform(smoothEasing2, [0, 1], ["-30px", "0px"]);
  const yMobileSecondCol = useTransform(smoothEasing2, [0, 1], ["80px", "0px"]);

  // [[Desktop animation],[Mobile animation]]
  return [
    [yFirstCol, ySecondCol, yThirdCol],
    [yMobileFirstCol, yMobileSecondCol],
  ];
}

const _HyamPrismicSliceTeamMemberOverview = (
  props: HyamPrismicSliceTeamMemberOverviewProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceTeamMemberOverviewStyles;

  const team_members: { team_member: TeamMemberDocument }[] = (
    slice?.primary?.sorting as any
  )?.data?.team_members;

  console.log("___ team_members", team_members);
  const ref = useRef(null);
  const [animationsDesktop, animationsMobile] = animationSettings(ref);

  //It wasn't possible to have just one component and have differents animations
  //by changing the style prop on the motion.div
  return (
    <div className={styles.container}>
      <div ref={ref}>
        {/* Mobile */}
        <div className="hyam-cols xl:hidden">
          {team_members.map(({ team_member }, index) => {
            const { data: member } = team_member;
            return (
              <motion.div
                className="group col-span-1 mb-6 md:col-span-3 md:mb-20 xl:col-span-4"
                style={{ translateY: animationsMobile[index % 2] }}
              >
                <TeamCard team_member={team_member} member={member} />
              </motion.div>
            );
          })}
        </div>
        {/* Desktop */}
        <div className="hyam-cols hidden xl:grid">
          {team_members.map(({ team_member }, index) => {
            const { data: member } = team_member;
            return (
              <motion.div
                className="group col-span-1 mb-6 md:col-span-3 md:mb-20 xl:col-span-4"
                style={{ translateY: animationsDesktop[index % 3] }}
              >
                <TeamCard team_member={team_member} member={member} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const TeamCard = ({
  team_member,
  member,
}: {
  team_member: TeamMemberDocument;
  member: TeamMemberDocument["data"];
}) => {
  return (
    <HyamPrismicLink href={team_member.url}>
      <div className="relative mb-4 aspect-hyam-34">
        <PrismicNextImage
          className="h-full w-full"
          field={member.profile_image}
        ></PrismicNextImage>
        <span className="absolute top-2 right-2 block w-fit cursor-pointer rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current stroke-none p-2 transition group-hover:bg-hyam-black group-hover:fill-hyam-primary-600 md:top-4 md:right-4">
          <svg
            className="close fill-inherit"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="17"
            viewBox="0 0 16 17"
            fill="none"
          >
            <g clip-path="url(#clip0_4384_1874)">
              <path d="M7.2 0.984375H8.8V16.9944H7.2V0.984375Z" />
              <path d="M16 8.18888V9.78988H0L8.74228e-08 8.18888H16Z" />
            </g>
            <defs>
              <clipPath id="clip0_4384_1874">
                <rect
                  width="16"
                  height="16.01"
                  fill="white"
                  transform="translate(0 0.984375)"
                />
              </clipPath>
            </defs>
          </svg>
        </span>
      </div>
      <div>
        <h5 className="hyam-text-h5 mb-1">
          {member.first_name} {member.last_name}
        </h5>
        <p className="hyam-text-body font-light">{member.role}</p>
      </div>
    </HyamPrismicLink>
  );
};

export const HyamPrismicSliceTeamMemberOverview = withConfigure<
  HyamPrismicSliceTeamMemberOverviewProps,
  HyamPrismicSliceTeamMemberOverviewStyles
>({
  componentName: "HyamPrismicSliceTeamMemberOverview",
  Component: _HyamPrismicSliceTeamMemberOverview,
  moduleStyles,
  // moduleAnimationProps,
});
