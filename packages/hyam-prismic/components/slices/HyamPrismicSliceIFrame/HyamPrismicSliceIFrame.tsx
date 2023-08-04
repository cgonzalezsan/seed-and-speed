import { IFrameSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicSliceIFrameStyles } from "./styles";
import { HyamPrismicButton, HyamPrismicLink } from "hyam-prismic/components/elements";

export type HyamPrismicSliceIFrameProps = {
  slice: IFrameSlice;
  styles?: Partial<HyamPrismicSliceIFrameStyles>;
  stylesReplace?: Partial<HyamPrismicSliceIFrameStyles>;
};

const _HyamPrismicSliceIFrame = (props: HyamPrismicSliceIFrameProps) => {
  const {
    slice: { primary, variation },
  } = props;

  const styles = props.styles as HyamPrismicSliceIFrameStyles;

  //Full Screen
  if (variation == "fullScreen") {
    return (
      <div className={styles.container_fulll_screen}>
        <HyamPrismicLink field={(primary as any).close_button_link}>
          <button className={styles.close_button}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M18.36 19.78L12 13.41l-6.36 6.37l-1.42-1.42L10.59 12L4.22 5.64l1.42-1.42L12 10.59l6.36-6.36l1.41 1.41L13.41 12l6.36 6.36z"
              />
            </svg>
          </button>
        </HyamPrismicLink>

        <iframe
          src={primary.iframe_url || ""}
          title={primary.iframe_title || ""}
          width="100%"
          height="100%"
        ></iframe>
      </div>
    );
  }

  //Default Variant
  return (
    <div className={styles.container}>
      <iframe
        src={primary.iframe_url || ""}
        title={primary.iframe_title || ""}
        width="100%"
        height="100%"
      ></iframe>
    </div>
  );
};

export const HyamPrismicSliceIFrame = withConfigure<
  HyamPrismicSliceIFrameProps,
  HyamPrismicSliceIFrameStyles
>({
  componentName: "HyamPrismicSliceIFrame",
  Component: _HyamPrismicSliceIFrame,
  moduleStyles,
});
