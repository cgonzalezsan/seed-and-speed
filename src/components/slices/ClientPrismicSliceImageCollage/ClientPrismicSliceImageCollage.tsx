import { ImageCollageSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceImageCollageStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";

export type ClientPrismicSliceImageCollageProps = {
  slice: ImageCollageSlice;
  styles?: Partial<ClientPrismicSliceImageCollageStyles>;
  stylesReplace?: Partial<ClientPrismicSliceImageCollageStyles>;
};

const _ClientPrismicSliceImageCollage = (props: ClientPrismicSliceImageCollageProps) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceImageCollageStyles;

  console.log("___ ClientPrismicSliceImageCollage", slice);

  return (
    <div className={styles.container}>
      <div className="mx-auto flex h-full max-w-lg flex-col justify-center text-center">
        <h1 className="hyam-text-h4 mb-6">{slice.primary.headline}</h1>
        <p className="hyam-text-h5">{slice.primary.subheadline}</p>
      </div>
      <PrismicNextImage
        field={slice.items[0].image}
        className="absolute top-8 left-4 aspect-hyam-43 max-w-xs"
      />
      <PrismicNextImage
        field={slice.items[1].image}
        className="absolute top-36 right-36 z-10 aspect-hyam-34"
      />

      <PrismicNextImage
        field={slice.items[2].image}
        className="absolute top-0 right-4  aspect-hyam-34"
      />

      <PrismicNextImage
        field={slice.items[3].image}
        className="absolute bottom-8 left-4 z-10 aspect-hyam-43"
      />

      <PrismicNextImage
        field={slice.items[4].image}
        className="absolute bottom-36 left-24  aspect-hyam-43"
      />

      <PrismicNextImage
        field={slice.items[5].image}
        className="absolute right-4 bottom-8  aspect-hyam-43"
      />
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
