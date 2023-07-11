---
inject: true
to: packages/hyam-prismic/components/slices/index.ts
append: true
skip_if: "./HyamPrismicSlice<%= sliceName %>"
---
export * from "./HyamPrismicSlice<%= sliceName %>";
