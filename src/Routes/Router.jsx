import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import GameDetails from "../Pages/GameDetails";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MyProfile from "../Pages/MyProfile";
import PrivateRouts from "./PrivateRouts";
import AllGame from "../Pages/AllGame";
import ForgetPassword from "../Pages/ForgetPassword";
import UpdateProfile from "../Pages/UpdateProfile";
import ErrorPage from "../Pages/ErrorPage";
import AboutUs from "../Pages/AboutUs";
import Loading from "../Pages/Loading";
import AddProduct from "../Component/AddProduct";
import UpdateApp from "../Component/UpdateApp";
import ServicePage from "../Pages/ServicePage";
import ServiceDetails from "../Pages/ServiceDetails";
import MyBooking from "../Pages/MyBooking";

const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: '/',
                element: <Home></Home>,
                loader: () => fetch('/appdata.json'),
                hydrateFallbackElement: <Loading></Loading>,
            },


        ]
    },
    {
        path: '/about-us',
        element: <AboutUs></AboutUs>,
    },
    {
        path: '/add-product',
        element: <AddProduct></AddProduct>,
    },
    {
        path: '/update-app/:id',
        element: <UpdateApp></UpdateApp>,
        // loader: ({ params }) => fetch(`http://localhost:3000/models/${params.id}`),
        loader: () => fetch(`/appdata.json`),
        hydrateFallbackElement: <Loading></Loading>,
    },
    {
        path: '/all-service',
        element: <ServicePage></ServicePage> ,
        loader: () => fetch("/serviceData.json"),
        // loader: () => fetch("http://localhost:3000/models"),
        hydrateFallbackElement: <Loading></Loading>,
    },
    {
        path: '/service-details/:id',
        element: <PrivateRouts>
            <ServiceDetails></ServiceDetails> ,
        </PrivateRouts>,
        loader: () => fetch(`/serviceData.json`),
        // loader: ({ params }) => fetch(`http://localhost:3000/models/${params.id}`),
        hydrateFallbackElement: <Loading></Loading>,
    },
    {
        path: '/my-booking',
        element: <PrivateRouts>
            <MyBooking></MyBooking> ,
        </PrivateRouts>,
        // loader: () => fetch(`/serviceData.json`),
        // loader: ({ params }) => fetch(`http://localhost:3000/models/${params.id}`),
        hydrateFallbackElement: <Loading></Loading>,
    },
    {
        path: '/auth',
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: '/auth/login',
                element: <Login></Login>,
            },
            {
                path: '/auth/register',
                element: <Register></Register>,
            },

            {
                path: '/auth/forget-password',
                element: <ForgetPassword></ForgetPassword>,
            },
            {
                path: '/auth/my-profile',
                element: <PrivateRouts>
                    <MyProfile></MyProfile>
                </PrivateRouts>,
            },
            {
                path: '/auth/update-profile',
                element: <UpdateProfile></UpdateProfile>,
            },
        ]
    },
    {
        path: '/apps',
        element: <h2>Apps Layout</h2>,
    },
    {
        path: '/*',
        element: <ErrorPage></ErrorPage>,
    },
])
export default router