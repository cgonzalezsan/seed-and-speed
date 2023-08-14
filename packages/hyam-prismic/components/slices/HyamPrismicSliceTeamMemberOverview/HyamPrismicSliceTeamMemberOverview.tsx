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
  // const easingCustom = { stiffness: 15, mass: 1, damping: 10 };
  // const easingCustom2 = { stiffness: 20, mass: 2, damping: 10 };

  const { scrollYProgress } = useScroll({ target: ref });

  //Smooth the Easing
  // const smoothEasing = useSpring(scrollYProgress, easingCustom);
  // const smoothEasing2 = useSpring(scrollYProgress, easingCustom2);
  const smoothEasing = scrollYProgress;
  const smoothEasing2 = scrollYProgress;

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
        <div className={styles.grid_container_mobile}>
          {team_members.map(({ team_member }, index) => {
            const { data: member } = team_member;
            return (
              <motion.div
                className={styles.content_container}
                style={{ translateY: animationsMobile[index % 2] }}
              >
                <TeamCard team_member={team_member} member={member} styles={styles} />
              </motion.div>
            );
          })}
        </div>
        {/* Desktop */}
        <div className={styles.grid_container_desktop}>
          {team_members.map(({ team_member }, index) => {
            const { data: member } = team_member;
            return (
              <motion.div
                className={styles.content_container}
                style={{ translateY: animationsDesktop[index % 3] }}
              >
                <TeamCard team_member={team_member} member={member} styles={styles} />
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
  styles,
}: {
  team_member: TeamMemberDocument;
  member: TeamMemberDocument["data"];
  styles: HyamPrismicSliceTeamMemberOverviewStyles;
}) => {
  return (
    <HyamPrismicLink href={team_member.url}>
      <div className={styles.image_container}>
        <PrismicNextImage
          className={styles.image}
          field={member.profile_image}
        ></PrismicNextImage>
        <span className={styles.button}>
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
        <h5 className={styles.name}>
          {member.first_name} {member.last_name}
        </h5>
        <p className={styles.role}>{member.role}</p>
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
