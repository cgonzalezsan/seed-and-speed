---
inject: true
to: packages/hyam-core/components/index.ts
append: true
skip_if: "./Hyam<%= elementName %>"
---
export * from "./Hyam<%= elementName %>";
