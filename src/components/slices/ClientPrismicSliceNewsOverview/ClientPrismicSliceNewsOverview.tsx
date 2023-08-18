import { NewsOverviewSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceNewsOverviewStyles,
} from "./styles";

export type ClientPrismicSliceNewsOverviewProps = {
  slice: NewsOverviewSlice;
  styles?: Partial<ClientPrismicSliceNewsOverviewStyles>;
  stylesReplace?: Partial<ClientPrismicSliceNewsOverviewStyles>;
};

const _ClientPrismicSliceNewsOverview = (
  props: ClientPrismicSliceNewsOverviewProps
) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceNewsOverviewStyles;

  console.log("___ ClientPrismicSliceNewsOverview", slice);

  return (
    <div className={styles.container}>
      NewsOverview
    </div>
  );
};

export const ClientPrismicSliceNewsOverview = withConfigure<
  ClientPrismicSliceNewsOverviewProps,
  ClientPrismicSliceNewsOverviewStyles
>({
  componentName: "ClientPrismicSliceNewsOverview",
  Component: _ClientPrismicSliceNewsOverview,
  moduleStyles,
  // moduleAnimationProps,
});
