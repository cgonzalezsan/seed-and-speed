---
inject: true
to: src/components/slices/index.ts
append: true
skip_if: "./ClientPrismicSlice<%= sliceName %>"
---
export * from "./ClientPrismicSlice<%= sliceName %>";
