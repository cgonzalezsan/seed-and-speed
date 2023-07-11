---
to: slices/<%= sliceName %>/index.ts
sh: "rm slices/<%= sliceName %>/index.js"
---
import { HyamPrismicSlice<%= sliceName %> } from "hyam-prismic/components/slices/HyamPrismicSlice<%= sliceName %>";
export default HyamPrismicSlice<%= sliceName %>;
