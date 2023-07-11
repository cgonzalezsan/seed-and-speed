---
inject: true
to: packages/hyam-prismic/components/documents/index.ts
append: true
skip_if: "./HyamPrismicDocument<%= documentName %>"
---
export * from "./HyamPrismicDocument<%= documentName %>";
