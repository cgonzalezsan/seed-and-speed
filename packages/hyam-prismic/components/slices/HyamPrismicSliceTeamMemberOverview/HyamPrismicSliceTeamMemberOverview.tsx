import { TeamMemberOverviewSlice, TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceTeamMemberOverviewStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicLink } from "hyam-prismic/components/elements";
import { MotionValue, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useWindowSize } from "usehooks-ts";

export type HyamPrismicSliceTeamMemberOverviewProps = {
  slice: TeamMemberOverviewSlice;
  styles?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
};

//Return the position of the Card, on mobile translate the second column by 50%
//on desktop translate the column by the corresponding animated value
function yPosition(width: number, index: number, animations: MotionValue[]) {
  let translateAnimation = {};
  if (width >= 1280) {
    translateAnimation = { translateY: animations[index % 3] };
  } else if (index % 2 != 0) {
    translateAnimation = { translateY: "50%" };
  }
  return translateAnimation;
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
  const physics = { stiffness: 15, mass: 1, damping: 10 };
  const physics2 = { stiffness: 20, mass: 2, damping: 10 };
  const { scrollYProgress } = useScroll({ target: ref });
  const yAnimation = useSpring(scrollYProgress, physics);
  const yAnimation2 = useSpring(scrollYProgress, physics2);
  const y1 = useTransform(yAnimation, [0, 1], ["70px", "0px"]);
  const y2 = useTransform(yAnimation, [0, 1], ["200px", "0px"]);
  const y3 = useTransform(yAnimation2, [0, 1], ["70px", "0px"]);
  const animations = [y1, y2, y3];
  const { width } = useWindowSize();

  return (
    <div className={styles.container}>
      <div ref={ref} className="hyam-cols">
        {team_members.map(({ team_member }, index) => {
          const { data: member } = team_member;
          let translateAnimation = yPosition(width, index, animations);
          return (
            // Card
            <motion.div
              className="group col-span-1 mb-6 md:col-span-3 md:mb-20 xl:col-span-4"
              style={translateAnimation}
            >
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
            </motion.div>
          );
        })}
      </div>
    </div>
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
