import ReactDOM from "react-dom/client";
import Header from "./component/Header";
import Body from "./component/Body";
// import Footer from "./component/Footer";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import About from "./component/About";
import Contact from "./component/ContactUs";
import Error from "./component/Error";
import { lazy, Suspense } from "react";


const About = lazy(() => import("./component/About"));

const LazyLoadingComponent = lazy(() => {
    console.log('Lazy import start aagudhu!');
    return import("./component/LazyLoadingComponent")
});

const AppLayout = () => {
    return (
        <div className="app-layout">
            <Header />
            <Outlet />
        </div>
    )
}

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path: "/",
                element: <Body />
            },
            {
                path: "/about",
                element: <Suspense fallback={<div>Lazy Loading fallback....</div>}><About /></Suspense>
            },
            {
                path: "/contact",
                element: <Contact />
            },
            // {
            //     path: "/lazy-loading",
            //     element: <LazyLoadingComponent />
            // },
            {
                path: "/lazy-loading",
                element: <Suspense fallback={<div>Lazy Loading fallback....</div>}><LazyLoadingComponent /></Suspense>
            },
            {
                path: "/restaurents/:resId",
                element: <div>Sample page</div>//<RestaurentMenu />
            }
        ],
        errorElement: <Error />
    },
])


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<RouterProvider router={appRouter} />)
