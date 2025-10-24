import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayouts></HomeLayouts>
    },
    {
        path: "/auth",
        element: <h2 >this is firebase</h2>
    },
    {
        path: "/*",
        element: <h3>Error404</h3>
    }
]);
export default router;