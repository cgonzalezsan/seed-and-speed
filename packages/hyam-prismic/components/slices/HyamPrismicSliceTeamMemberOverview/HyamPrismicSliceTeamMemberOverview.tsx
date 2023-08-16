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
import { RefObject, use, useEffect, useRef, useState } from "react";

export type HyamPrismicSliceTeamMemberOverviewProps = {
  slice: TeamMemberOverviewSlice;
  styles?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
};

function animationSettings(ref: RefObject<HTMLElement>, offsets: any) {
  const { scrollYProgress }: any = useScroll({
    target: ref,
    offset: ["start center", "80% center"],
  });

  //Desktop Animation
  const yFirstCol = useTransform(scrollYProgress, [0, 1], offsets[0]);
  const ySecondCol = useTransform(scrollYProgress, [0, 1], offsets[1]);
  const yThirdCol = useTransform(scrollYProgress, [0, 1], offsets[2]);

  //Mobile Animation
  const yMobileFirstCol = useTransform(scrollYProgress, [0, 1], ["-30px", "0px"]);
  const yMobileSecondCol = useTransform(scrollYProgress, [0, 1], ["80px", "0px"]);

  // [[Desktop animation],[Mobile animation]]
  return [
    [yFirstCol, ySecondCol, yThirdCol],
    [yMobileFirstCol, yMobileSecondCol],
  ];
}

const calculateOffset = (cols: any, scenario: any, hCard: number) => {
  switch (scenario) {
    case 1:
      return [
        ["0px", "0px"],
        ["200px", "0px"],
        ["0px", "0px"],
      ];
    case 2:
      return [
        ["0px", `-${hCard}px`],
        ["200px", "0px"],
        ["0px", `-${hCard}px`],
      ];
    case 3:
      return [
        ["0px", "0px"],
        ["200px", "0px"],
        ["0px", `-${hCard}px`],
      ];
  }
};

const _HyamPrismicSliceTeamMemberOverview = (
  props: HyamPrismicSliceTeamMemberOverviewProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceTeamMemberOverviewStyles;

  const team_members: { team_member: TeamMemberDocument }[] = (
    slice?.primary?.sorting as any
  )?.data?.team_members;

  const ref = useRef<any>(null);
  const refSecondCol = useRef<any>();
  let firstColumnDesktop: TeamMemberDocument[] = [];
  let secondColumnDesktop: TeamMemberDocument[] = [];
  let thirdColumnDesktop: TeamMemberDocument[] = [];
  const [hCard, setHcard] = useState(700);
  team_members.forEach(({ team_member }, index) => {
    switch (index % 3) {
      case 0:
        firstColumnDesktop.push(team_member);
        break;
      case 1:
        secondColumnDesktop.push(team_member);
        break;
      case 2:
        thirdColumnDesktop.push(team_member);
        break;
    }
  });

  useEffect(() => {
    let h = refSecondCol.current.clientHeight;
    setHcard(h / secondColumnDesktop.length);
    console.log("___ h", hCard);
    console.log("___ hCard", hCard);
    if (window.innerWidth >= 1280) {
      ref.current.style.height = `${h}px`;
    }
  }, []);

  let scenario = 3;
  let tmp;
  console.log(
    "___ test",
    firstColumnDesktop.length,
    secondColumnDesktop.length,
    thirdColumnDesktop.length,
  );
  //same amount of items
  if (
    firstColumnDesktop.length == secondColumnDesktop.length &&
    firstColumnDesktop.length == thirdColumnDesktop.length
  ) {
    scenario = 1;
    //the last col is empty
  } else if (firstColumnDesktop.length == secondColumnDesktop.length) {
    scenario = 2;
    tmp = secondColumnDesktop;
    secondColumnDesktop = thirdColumnDesktop;
    thirdColumnDesktop = tmp;
  } else {
    tmp = thirdColumnDesktop;
    thirdColumnDesktop = firstColumnDesktop;
    firstColumnDesktop = tmp;
  }
  console.log("___ scenario", scenario);
  let offsets = calculateOffset(
    [firstColumnDesktop, secondColumnDesktop, thirdColumnDesktop],
    scenario,
    hCard,
  );

  const [animationsDesktop, animationsMobile] = animationSettings(ref, offsets);
  console.log("___ test", firstColumnDesktop);
  //It wasn't possible to have just one component and have differents animations
  //by changing the style prop on the motion.div
  return (
    <div className={styles.container}>
      <div ref={ref} className={styles.container_ref}>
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
          <motion.div
            className={styles.content_container_desktop}
            layout
            style={{ translateY: animationsDesktop[0] }}
          >
            {firstColumnDesktop.map((team_member) => {
              return (
                <TeamCard
                  team_member={team_member}
                  member={team_member.data}
                  styles={styles}
                />
              );
            })}
          </motion.div>
          <motion.div
            ref={refSecondCol}
            className={styles.content_container_desktop}
            style={{ translateY: animationsDesktop[1] }}
          >
            {secondColumnDesktop.map((team_member) => {
              return (
                <TeamCard
                  team_member={team_member}
                  member={team_member.data}
                  styles={styles}
                />
              );
            })}
          </motion.div>
          <motion.div
            className={styles.content_container_desktop}
            style={{ translateY: animationsDesktop[2] }}
          >
            {thirdColumnDesktop.map((team_member) => {
              return (
                <TeamCard
                  team_member={team_member}
                  member={team_member.data}
                  styles={styles}
                />
              );
            })}
          </motion.div>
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
