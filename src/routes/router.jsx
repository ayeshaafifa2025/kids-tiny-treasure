import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Login from "../components/Login";
import Register from "../components/Register";
import Home from "../pages/Home";
import Toys from "../pages/Toys";
import ToyDetails from "../pages/ToyDetails";
import PrivateRoute from "../provider/PrivateRoute";
import AuthLayout from "../Layouts/AuthLayout";
import Profile from "../components/Profile";
import User from "../Layouts/User";
import QuickLinks from "../Layouts/QuickLinks";
import About from "../components/About";
import Contact from "../components/Contact";
import Terms from "../components/Terms";
import Privacy from "../components/Privacy";
import Coupons from "../components/Coupons";
import Special from "../Layouts/Special";
import ForgetPassword from "../components/ForgetPassword";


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
        path: '/person',
        element: <PrivateRoute><User></User></PrivateRoute>,
        children:[
            {
                path : '/person/profile',
        element:  <Profile></Profile>
            }

        ]
    },
    { path : '/special',
        element: <PrivateRoute> <Special></Special></PrivateRoute>,
        children:[
            {
                path: '/special/coupons',
                element: <Coupons></Coupons>
            }
        ]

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
    },
    {
        path: '/auth/forgetPassword',
        element: <ForgetPassword></ForgetPassword>
    }
        ]
    },
   
    {
        path: "/*",
        element: <h3>Error404</h3>
    }
    ,
    
    {
        path: "/quick",
        element: <QuickLinks></QuickLinks>,
        children:[

             {
        path: "/quick/about",
        element: <About></About>
    },
    {
        path: "/quick/contact",
        element: <Contact></Contact>
    },
    {
        path: "/quick/terms",
        element: <Terms></Terms>
    },
    {
        path: "/quick/privacy",
        element: <Privacy></Privacy>
    }
        ]
        
    }
    
]);
export default router;