---
to: slices/<%= sliceName %>/index.ts
sh: "rm slices/<%= sliceName %>/index.js"
---
import { ClientPrismicSlice<%= sliceName %> } from "src/components/slices/ClientPrismicSlice<%= sliceName %>";
export default ClientPrismicSlice<%= sliceName %>;
