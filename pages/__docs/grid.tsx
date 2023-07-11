import _ from "lodash";
import { useState, useEffect } from "react";
import cn from "classnames";
import { useWindowSize } from "usehooks-ts";
import { useBreakpoint, useBreakpointIndex } from "hyam-core/hooks/useBreakpoint";
import { addStylesKeys } from "hyam-core/utils";

const _styles = {
  container: "pt-hyam-navbar-h-sm lg:pt-hyam-navbar-h-xl xl:pt-hyam-navbar-h-xl",

  h1: cn("hyam-text-h1", "mb-10"),
  h4: "hyam-text-h4 mb-2",
  link: cn("block", "underline", "mb-2", "hyam-text-h4"),
  error: cn("text-red-500", "font-bold", "mb-6"),

  example_hyam_cols_container: cn("hyam-cols", "mt-10"),
  example_hyam_cols_title: cn(
    "hyam-text-h4",
    "mb-2",
    "col-span-2 md:col-span-6 xl:col-span-12",
  ),
  example_hyam_cols_description: cn(
    "col-span-2 md:col-span-6 xl:col-span-12",
    "mt-2 mb-8",
  ),
  example_hyam_cols_pill: cn(
    "p-4",
    "bg-hyam-primary-500",
    "text-hyam-white",
    "rounded-md",
    "text-center",
  ),
  example_hyam_cols_pill_2: cn(
    "p-4",
    "col-span-2",
    "bg-hyam-primary-500",
    "text-hyam-white",
    "rounded-md",
    "text-center",
  ),

  example_hyam_cols_nested_container: cn(
    "hyam-cols",
    "col-span-2 md:col-span-6 xl:col-span-12",
    "bg-teal-500",
    "p-2",
    "rounded-md",
  ),
  example_hyam_cols_nested_sub_container: cn(
    "hyam-cols",
    "grid-cols-1 md:grid-cols-3 xl:grid-cols-6",
    "bg-yellow-500",
    "p-2",
    "rounded-md",
    "col-span-1 md:col-span-3 xl:col-span-6",
  ),

  example_hyam_grid_container: cn("hyam-grid", "mt-2"),
  example_hyam_grid_description: cn("col-span-2 md:col-span-6 xl:col-span-12"),

  data_container: "mb-6",
};
const styles = addStylesKeys(_styles, "GridDocs");

const breakpoints = {
  "2xl": 1536,
  xl: 1280,
  lg: 1024,
  md: 768,
  sm: 640,
};

const useError = ({
  breakpoint,
  breakpointIndex,
  windowWidth,
}: {
  breakpoint: string;
  breakpointIndex: number;
  windowWidth: number;
}) => {
  const [error, setError] = useState("");
  useEffect(() => {
    // 2xl
    if (
      windowWidth >= breakpoints["2xl"] &&
      (breakpoint !== "2xl" || breakpointIndex !== 5)
    ) {
      setError("2xl");
    }
    // xl
    else if (
      windowWidth < breakpoints["2xl"] &&
      windowWidth >= breakpoints.xl &&
      (breakpoint !== "xl" || breakpointIndex !== 4)
    ) {
      setError("xl");
    }
    // lg
    else if (
      windowWidth < breakpoints.xl &&
      windowWidth >= breakpoints.lg &&
      (breakpoint !== "lg" || breakpointIndex !== 3)
    ) {
      setError("lg");
    }
    // md
    else if (
      windowWidth < breakpoints.lg &&
      windowWidth >= breakpoints.md &&
      (breakpoint !== "md" || breakpointIndex !== 2)
    ) {
      setError("md");
    }
    // sm
    else if (
      windowWidth < breakpoints.md &&
      windowWidth >= breakpoints.sm &&
      (breakpoint !== "sm" || breakpointIndex !== 1)
    ) {
      setError("sm");
    }
    // xs
    else if (
      windowWidth < breakpoints.sm &&
      (breakpoint !== "xs" || breakpointIndex !== 0)
    ) {
      setError("sm");
    } else {
      setError("");
    }
  }, [error, windowWidth, breakpoint, breakpointIndex]);

  return error;
};

const ExampleHyamCols = () => {
  return (
    <div className={styles.example_hyam_cols_container}>
      <h4 className={styles.example_hyam_cols_title}>hyam-cols</h4>
      <p className={styles.example_hyam_cols_description}>
        This example shows how to use hyam-cols class. The hyam-cols class is a custom
        utility class that defines the column system for the boilerplate. Resize the
        browser window and inspect the code to learn how themed, responsive stylings are
        implemented in the app.
      </p>
      {_.times(12, (n) => (
        <div className={styles.example_hyam_cols_pill} key={n}>
          {n + 1}
        </div>
      ))}
      <p className={styles.example_hyam_cols_description}>
        Notice that hyam-cols only defines gaps between columns, but gaps between rows are
        set to 0.
      </p>
      {_.times(6, (n) => (
        <div className={styles.example_hyam_cols_pill_2} key={n}>
          {n + 1}
        </div>
      ))}
      <p className={styles.example_hyam_cols_description}>
        You can use col-span-* classes to specify the width of grid contents. The example
        above uses col-span-2.
      </p>
      <div className={styles.example_hyam_cols_nested_container}>
        <div className={styles.example_hyam_cols_nested_sub_container}>
          {_.times(6, (n) => (
            <div className={styles.example_hyam_cols_pill} key={n}>
              {n + 1}
            </div>
          ))}
        </div>
        <div className={styles.example_hyam_cols_nested_sub_container}>
          {_.times(6, (n) => (
            <div className={styles.example_hyam_cols_pill} key={n}>
              {n + 1}
            </div>
          ))}
        </div>
      </div>
      <p className={styles.example_hyam_cols_description}>
        hyam-cols can be nested to create more complex layouts such as sidebars, two
        columns containers, etc. On the hyam-cols nested container you can override
        grid-cols-* to define the respective number of columns while keeping the same
        column gap. Look at the source code to see how this example is implementd.
      </p>
    </div>
  );
};

const ExampleHyamGrid = () => {
  return (
    <div className={styles.example_hyam_grid_container}>
      <h4 className={styles.example_hyam_cols_title}>hyam-grid</h4>
      <p className={styles.example_hyam_grid_description}>
        hyam-grid class also adds row-gaps to the grid elements. Resize the window to lg
        or smaller and compare this example with the hyam-cols above.
      </p>
      {_.times(12, (n) => (
        <div className={styles.example_hyam_cols_pill} key={n}>
          {n + 1}
        </div>
      ))}
    </div>
  );
};

const ExampleHyamColsFlex = () => {
  return (
    <div className="mt-10 mb-4">
      <h4 className={styles.example_hyam_cols_title}>hyam-w-cols-* and hyam-flex-cols</h4>
      <p className={styles.example_hyam_cols_description}>
        hyam-w-cols-* classes allows you to use grid widths values for elements outside a
        grid. This can be very useful for cases where hyam-grid or hyam-cols are not
        suitable.
      </p>
      <div className="children:mb-2 mb-10">
        <div className={cn("hyam-w-cols-1", styles.example_hyam_cols_pill)}>
          hyam-w-cols-1
        </div>
        <div className={cn("hyam-w-cols-2", styles.example_hyam_cols_pill)}>
          hyam-w-cols-2
        </div>
        <div
          className={cn("hyam-w-cols-3 hidden md:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-3
        </div>
        <div
          className={cn("hyam-w-cols-4 hidden md:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-4
        </div>
        <div
          className={cn("hyam-w-cols-5 hidden md:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-5
        </div>
        <div
          className={cn("hyam-w-cols-6 hidden md:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-6
        </div>
        <div
          className={cn("hyam-w-cols-7 hidden xl:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-7
        </div>
        <div
          className={cn("hyam-w-cols-8 hidden xl:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-8
        </div>
        <div
          className={cn("hyam-w-cols-9 hidden xl:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-9
        </div>
        <div
          className={cn("hyam-w-cols-10 hidden xl:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-10
        </div>
        <div
          className={cn("hyam-w-cols-11 hidden xl:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-11
        </div>
        <div
          className={cn("hyam-w-cols-12 hidden xl:block", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-12
        </div>
      </div>

      <div className="hyam-flex-cols hyam-row-gap flex-wrap justify-center">
        <div className={cn("hyam-w-cols-2", styles.example_hyam_cols_pill)}>
          hyam-w-cols-2
        </div>
        <div className={cn("hyam-w-cols-2", styles.example_hyam_cols_pill)}>
          hyam-w-cols-2
        </div>
      </div>
      <p className={styles.example_hyam_cols_description}>
        An example where hyam-cols and hyam-grid wont work is when we need to center items
        inside the grid system. For this specific case, a simple solution is to use
        hyam-flex-cols with hyam-w-cols-* classes.
      </p>

      <div className="hyam-flex-cols hyam-row-gap flex-wrap justify-center">
        <div
          className={cn("hyam-w-cols-2 md:hyam-w-cols-5", styles.example_hyam_cols_pill)}
        >
          hyam-w-cols-2 md:hyam-w-cols-5
        </div>
      </div>
      <p className={styles.example_hyam_cols_description}>
        Another example is odd centered columns with widths such as hyam-w-cols-5.
      </p>
    </div>
  );
};

const GridDocs = () => {
  const breakpoint = useBreakpoint();
  const breakpointIndex = useBreakpointIndex();
  const { width: windowWidth } = useWindowSize();
  const error = useError({ breakpoint, breakpointIndex, windowWidth });

  return (
    <div className={styles.container}>
      <div className={styles.h1}>__docs/grid.tsx</div>
      <a
        className={styles.link}
        target="_blank"
        rel="noreferrer"
        href="https://www.figma.com/file/yIDIq3PemnohylKw0MZORb/Boilerplate-Master-Design-System?type=design&node-id=826-14695&mode=design&t=DY45AOWLcurWzjBQ-0"
      >
        Figma Design Reference
      </a>
      <pre className={styles.data_container}>
        <div>
          2xl (5) {">= "}
          {breakpoints["2xl"]}px
        </div>
        <div>
          xl{"  "}(4) {">= "}
          {breakpoints.xl}px
        </div>
        <div>
          lg{"  "}(3) {">= "}
          {breakpoints.lg}px
        </div>
        <div>
          md{"  "}(2) {">= "}
          {breakpoints.md}px
        </div>
        <div>
          sm{"  "}(1) {">= "}
          {breakpoints.sm}px
        </div>
        <div>
          xs{"  "}(0) {" < "}
          {breakpoints.sm}px
        </div>
      </pre>
      <h4 className={styles.h4}>Measurements</h4>
      <pre className={styles.data_container}>
        <div>window width: {windowWidth}px</div>
        <div>useBreakpoint(): {breakpoint}</div>
        <div>useBreakpointIndex(): {breakpointIndex}</div>
      </pre>
      {error && (
        <pre className={styles.error}>
          <div>Incorrect implemenation for {error}</div>
          <div>Check Figma Design Reference and Measurements above</div>
        </pre>
      )}
      <ExampleHyamCols />
      <ExampleHyamGrid />
      <ExampleHyamColsFlex />
    </div>
  );
};

export default GridDocs;
