import { ImageCollageSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceImageCollageStyles,
} from "./styles";

export type ClientPrismicSliceImageCollageProps = {
  slice: ImageCollageSlice;
  styles?: Partial<ClientPrismicSliceImageCollageStyles>;
  stylesReplace?: Partial<ClientPrismicSliceImageCollageStyles>;
};

const _ClientPrismicSliceImageCollage = (
  props: ClientPrismicSliceImageCollageProps
) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceImageCollageStyles;

  console.log("___ ClientPrismicSliceImageCollage", slice);

  return (
    <div className={styles.container}>
      ImageCollage
    </div>
  );
};

export const ClientPrismicSliceImageCollage = withConfigure<
  ClientPrismicSliceImageCollageProps,
  ClientPrismicSliceImageCollageStyles
>({
  componentName: "ClientPrismicSliceImageCollage",
  Component: _ClientPrismicSliceImageCollage,
  moduleStyles,
  // moduleAnimationProps,
});
