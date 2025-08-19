import {
  type RouteConfig,
  route,
  index,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("../src/featured/Layout.tsx", [
    index("routes/home.tsx"),
    route("pokedex", "routes/pokedex.tsx"),
    route("entrenadores-pokemon", "routes/trainers.tsx"),
  ]),
] satisfies RouteConfig;
