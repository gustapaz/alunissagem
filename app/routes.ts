import { type RouteConfig, index, route } from "@react-router/dev/routes";
export default [
  index("routes/archive.tsx"),
  route("missao/", "routes/mission.tsx"),
  route("creditos/", "routes/credits.tsx"),
] satisfies RouteConfig;
