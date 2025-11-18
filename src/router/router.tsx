import { createBrowserRouter } from "react-router-dom";
import Layout from "@/Layout/Layout";
import MainPage from "@/MainPage/MainPage";
import BlogPage from "@/BlogPage/BlogPage";
import TinyProjectsPage from "@/TinyProjectsPage/TinyProjectsPage";
import About from "@/About/about";
import NotFound from "@/NotFound/NotFound";
import BlogPageContent2x0 from "@/BlogPage/animate/BlogPage2x0";
import BlogPageMusic from "@/BlogPage/musicRecommendation/BlogPageMusic";
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <MainPage/>
      },
      {
        path: '/BlogPage',
        element:<BlogPage/>,
        children: [
          {
            path:'/BlogPage/BlogPage2x0',
            element: <BlogPageContent2x0/>
          },
          {
            path:'/BlogPage/BlogPageMusic',
            element: <BlogPageMusic/>
          }
        ]
      },
      {
        path: '/TinyProjectsPage',
        element: <TinyProjectsPage/>
      },
      {
        path: '/About',
        element: <About/>
      },
      {
        path:'*',
        element:<NotFound/>
      },
      
    ]
  },  
  

])
export default router;
