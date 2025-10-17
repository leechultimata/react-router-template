import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/layout.jsx", [
        route("/:slug?", "routes/anypage.jsx"),
    ])
   
] satisfies RouteConfig;
