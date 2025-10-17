import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("routes/layout.jsx", [
        index("routes/home.jsx"),
        route("/somepage", "routes/somepage.jsx"),
        route("/elsepage", "routes/elsepage.jsx"),
    ])
   
] satisfies RouteConfig;
