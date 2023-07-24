import MyComponent from "../../../../slices/CallToAction";

export default {
  title: "slices/CallToAction",
};

export const _Default = () => (
  <MyComponent
    slice={{
      variation: "default",
      version: "sktwi1xtmkfgx8626",
      items: [{}],
      primary: {
        eyebrow_headline: "cover",
        headline: [{ type: "heading2", text: "Discussion", spans: [] }],
        subheadline: [{ type: "heading5", text: "Pretty", spans: [] }],
        button_label: "electric",
        button_link: { link_type: "Web", url: "https://prismic.io" },
        button_style: "Contained Button",
        email: "flower",
      },
      id: "_Default",
      slice_type: "call_to_action",
    }}
  />
);
_Default.storyName = "";
