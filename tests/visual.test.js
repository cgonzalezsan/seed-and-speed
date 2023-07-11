const _ = require("lodash");
const { toMatchImageSnapshot } = require("jest-image-snapshot");

const WIDTH_LG = 1400;
const WIDTH_MD = 900;
const WIDTH_SM = 400;

const viewportsDefault = {
  lg: { width: WIDTH_LG, height: 2500 },
  md: { width: WIDTH_MD, height: 3000 },
  sm: { width: WIDTH_SM, height: 3500 },
};

const viewports169 = {
  lg: { width: WIDTH_LG, height: Math.round(WIDTH_LG * (9 / 16)) },
  md: { width: WIDTH_MD, height: Math.round(WIDTH_MD * (16 / 9)) },
  sm: { width: WIDTH_SM, height: Math.round(WIDTH_SM * (16 / 9)) },
};

expect.extend({ toMatchImageSnapshot });

const pages = [
  { slug: "slice-showcase" },
  { slug: "slice-content" },
  { slug: "slice-success-story" },
  { slug: "slice-contact" },
  { slug: "slice-hero-background-media", viewports: viewports169 },
  { slug: "slice-hero-background-image-cropped", viewports: viewports169 },
  { slug: "slice-hero-split-image" },
  { slug: "slice-features" },
  { slug: "slice-call-to-action" },
  { slug: "slice-logo-slider" },
  { slug: "slice-testimonials" },
  { slug: "slice-blog-post-overview" },
  { slug: "slice-hero-simple" },
  { slug: "slice-social-proof" },
  { slug: "slice-faqs" },
  { slug: "slice-jobs-overview" },
  { slug: "slice-blog-post-overview" },
];

const pagesWithBreakpoints = (() => {
  const result = [];

  _.each(pages, ({ slug, viewports }) => {
    result.push({
      slug,
      width: viewports?.sm?.width || viewportsDefault.sm.width,
      height: viewports?.sm?.height || viewportsDefault.sm.height,
      breakpoint: "sm",
    });
    result.push({
      slug,
      width: viewports?.md?.width || viewportsDefault.md.width,
      height: viewports?.md?.height || viewportsDefault.md.height,
      breakpoint: "md",
    });
    result.push({
      slug,
      width: viewports?.lg?.width || viewportsDefault.lg.width,
      height: viewports?.lg?.height || viewportsDefault.lg.height,
      breakpoint: "lg",
    });
  });

  return result;
})();

describe("Visual Testing", () => {
  jest.setTimeout(50000);

  // beforeAll(async () => { });

  // Jest loops: https://robertmarshall.dev/blog/how-to-loop-in-jest-unit-tests/
  // Puppeteer example: https://pptr.dev/#example
  test.each(pagesWithBreakpoints)("Page: $slug $breakpoint", async (props) => {
    const { slug, width, height, breakpoint } = props;

    await page.setViewport({ width, height });

    // networkidle0: wait for all images to load
    await page.goto(URL + slug, { waitUntil: "networkidle0" });
    // await page.goto(URL + slug, { waitUntil: "domcontentloaded" });

    const image = await page.screenshot();

    expect(image).toMatchImageSnapshot({
      // failureThreshold: "0.01",
      failureThresholdType: "percent",
      customSnapshotsDir: "tests/screenshots/",
      customSnapshotIdentifier: slug + "-" + breakpoint,
      allowSizeMismatch: true,
    });
  });
});
