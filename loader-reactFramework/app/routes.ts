import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),

  route("about", "routes/about.tsx"),
  route("pesado", "routes/pesado.tsx"),
] satisfies RouteConfig;
