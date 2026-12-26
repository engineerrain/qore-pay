import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/checkout/index.tsx"),
  route("/checkout/chn-01", "routes/checkout/aptpaypull/index.tsx"),
] satisfies RouteConfig;
