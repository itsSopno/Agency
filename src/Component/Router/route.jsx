
import { createBrowserRouter } from "react-router-dom";
import App from '../../App.jsx';
import { Home } from '../Home/home.jsx';
import { About } from '../About/about.jsx';
import { Services } from '../Services/services.jsx';
import { Blog } from '../Blog/blog.jsx';
import { BlogPost } from '../Blog/BlogPost.jsx';
import { Contact } from '../Contact/contact.jsx';
import PrivacyPolicy from '../Legal/PrivacyPolicy.jsx';
import TermsOfService from '../Legal/TermsOfService.jsx';
import RefundPolicy from '../Legal/RefundPolicy.jsx';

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