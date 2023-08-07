import _ from "lodash";
import { NewsPostOverviewSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceNewsPostOverviewStyles,
} from "./styles";
import linkedInPosts from "root/data/linkedInPosts.json";

export type HyamPrismicSliceNewsPostOverviewProps = {
  slice: NewsPostOverviewSlice;
  styles?: Partial<HyamPrismicSliceNewsPostOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceNewsPostOverviewStyles>;
};

const _HyamPrismicSliceNewsPostOverview = (
  props: HyamPrismicSliceNewsPostOverviewProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceNewsPostOverviewStyles;

  console.log("___ HyamPrismicSliceNewsPostOverview", linkedInPosts);

  return (
    <div className="pt-24">
      {_.map(linkedInPosts.posts, (post) => (
        <div className="mb-8 border-2 border-black p-4">
          <p>{post?.article_title}</p>
          <p>{post?.post_date_time}</p>
          <div dangerouslySetInnerHTML={{ __html: post?.description }} />
          <br />
          <br />
          <img className="w-[300px]" src={post?.image_urls?.[0]} />
        </div>
      ))}
    </div>
  );
};

export const HyamPrismicSliceNewsPostOverview = withConfigure<
  HyamPrismicSliceNewsPostOverviewProps,
  HyamPrismicSliceNewsPostOverviewStyles
>({
  componentName: "HyamPrismicSliceNewsPostOverview",
  Component: _HyamPrismicSliceNewsPostOverview,
  moduleStyles,
  // moduleAnimationProps,
});
