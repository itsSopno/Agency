/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter } from "react-router-dom";
import { lazy } from 'react';
import App from '../../App.jsx'

const Home = lazy(() => import('../Home/home.jsx').then(module => ({ default: module.Home })));
const About = lazy(() => import('../About/about.jsx').then(module => ({ default: module.About })));
const Services = lazy(() => import('../Services/services.jsx').then(module => ({ default: module.Services })));
const Blog = lazy(() => import('../Blog/blog.jsx').then(module => ({ default: module.Blog })));
const BlogPost = lazy(() => import('../Blog/BlogPost.jsx').then(module => ({ default: module.BlogPost })));
const Contact = lazy(() => import('../Contact/contact.jsx').then(module => ({ default: module.Contact })));
const PrivacyPolicy = lazy(() => import('../Legal/PrivacyPolicy.jsx'));
const TermsOfService = lazy(() => import('../Legal/TermsOfService.jsx'));
const RefundPolicy = lazy(() => import('../Legal/RefundPolicy.jsx'));

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "services",
                element: <Services />
            },
            {
                path: "blog",
                element: <Blog />
            },
            {
                path: "blog/:slug",
                element: <BlogPost />
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "privacy",
                element: <PrivacyPolicy />
            },
            {
                path: "terms",
                element: <TermsOfService />
            },
            {
                path: "refund",
                element: <RefundPolicy />
            }
        ]
    }
])

export default router