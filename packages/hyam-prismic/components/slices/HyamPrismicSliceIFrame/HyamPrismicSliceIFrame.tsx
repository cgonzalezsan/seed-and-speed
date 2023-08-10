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
              className="h-7 w-7"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <g clip-path="url(#clip0_3372_19014)">
                <path
                  d="M17.0947 5.76719L18.2261 6.89857L6.9053 18.2193L5.77393 17.088L17.0947 5.76719Z"
                  fill="currentColor"
                />
                <path
                  d="M18.2229 17.0841L17.0908 18.2162L5.77711 6.90246L6.90919 5.77038L18.2229 17.0841Z"
                  fill="currentColor"
                />
              </g>
              <defs>
                <clipPath id="clip0_3372_19014">
                  <rect
                    width="16"
                    height="16.01"
                    fill="white"
                    transform="translate(12.0035 0.676025) rotate(45)"
                  />
                </clipPath>
              </defs>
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
