import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Login from "../components/Login";
import Register from "../components/Register";
import Home from "../pages/Home";
import Toys from "../pages/Toys";
import ToyDetails from "../pages/ToyDetails";
import PrivateRoute from "../provider/PrivateRoute";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayouts></HomeLayouts>,
        children:[{
            index: true,
            loader:()=>fetch('/toys.json'),
             path:"/",
            element: <Home></Home>
        }

           
        ]
    },
    {
         loader:()=>fetch("/toyDetails.json"),
        path :"/toy-details/:toyId",
        element: <PrivateRoute>
            <ToyDetails></ToyDetails>
        </PrivateRoute>
       

    },
    {
        path: "/auth",
        element: <h2 className="text-red-500" >this is authentication layout</h2>
    },
    {
        path: "/auth/login",
        element: <Login></Login>
    },
    {
        path: "/*",
        element: <h3>Error404</h3>
    },
    {
        path: "auth/register",
        element: <Register></Register>
    }
]);
export default router;