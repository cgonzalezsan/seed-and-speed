import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamGridZigZagStyles } from "./styles";
import { HyamGridZigZag3Cols, HyamGridZigZag2Cols } from "hyam-core/components";

export type HyamGridZigZagProps = {
  styles?: Partial<HyamGridZigZagStyles>;
  stylesReplace?: Partial<HyamGridZigZagStyles>;
  items: React.ReactNode[];
};

export const _HyamGridZigZag = (props: HyamGridZigZagProps) => {
  const styles = props.styles as HyamGridZigZagStyles;
  const { items } = props;

  console.log("___ HyamGridZigZag", props);

  return (
    <div className={styles.container}>
      {/* Mobile */}
      <HyamGridZigZag2Cols
        items={items}
        styles={{ container: styles.grid_container_mobile }}
      />
      {/* Desktop */}
      <HyamGridZigZag3Cols
        items={items}
        styles={{ container: styles.grid_container_desktop }}
      />
    </div>
  );
};

export const HyamGridZigZag = withConfigure<HyamGridZigZagProps, HyamGridZigZagStyles>({
  componentName: "HyamGridZigZag",
  Component: _HyamGridZigZag,
  moduleStyles,
});
