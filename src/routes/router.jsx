import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Login from "../components/Login";
import Register from "../components/Register";
import Home from "../pages/Home";
import Toys from "../pages/Toys";
import ToyDetails from "../pages/ToyDetails";
import PrivateRoute from "../provider/PrivateRoute";
import AuthLayout from "../Layouts/AuthLayout";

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
        element: <AuthLayout></AuthLayout>,
        children:[

             {
        path: "/auth/login",
        element: <Login></Login>
    },
    {
        path: "/auth/register",
        element: <Register></Register>
    }
        ]
    },
   
    {
        path: "/*",
        element: <h3>Error404</h3>
    }
    
]);
export default router;