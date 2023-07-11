---
inject: true
to: packages/hyam-prismic/components/elements/index.ts
append: true
skip_if: "./HyamPrismic<%= elementName %>"
---
export * from "./HyamPrismic<%= elementName %>";
