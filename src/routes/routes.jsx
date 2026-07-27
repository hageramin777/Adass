import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layouts/mainLayout/MainLayout";
import Home from "../features/home/Home";
import Blogs from "../features/blog/pages/Blogs";
import BlogDetails from "../features/blog/pages/BlogDetails";
import AboutUs from "../features/aboutUs/aboutUs";
export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="home" /> },
      { path: "home", element: <Home /> },
      { path: "about-us", element: <AboutUs /> },
      { path: "blogs", element: <Blogs /> },
      { path: "blogs/:slug", element: <BlogDetails /> },
      { path: "*", element: <h1>404 page</h1> },
    ],
  },
]);
