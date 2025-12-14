import { createBrowserRouter } from "react-router-dom";
import Layout from "@/Layout/Layout";
import MainPage from "@/MainPage/MainPage";
import BlogPage from "@/BlogPage/BlogPage";
import BlogPageEnter from "@/BlogPage/BlogPageEnter/BlogPageEnter"
import TinyProjectsPage from "@/TinyProjectsPage/TinyProjectsPage";
import About from "@/About/about";
import NotFound from "@/NotFound/NotFound";

import BlogPageContent1x0 from "@/BlogPage/techProducts/BlogPage1x0";
import BlogPageContent1x1 from "@/BlogPage/techProducts/BlogPage1x1";
import BlogPageContent2x0 from "@/BlogPage/animate/BlogPage2x0";
import BlogPageContent2x1 from "@/BlogPage/animate/BlogPage2x1";
import BlogPageContent4x0 from "@/BlogPage/life/BlogPage4x0";

import BlogPageMusic from "@/BlogPage/musicRecommendation/BlogPageMusic";

import TinyProjectsHomePage from "@/TinyProjectsPage/TinyProjectsHomePage/TinyProjectsHomePage";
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
            path: '/BlogPage',
            element: <BlogPageEnter/>
          },
          {
            path:'/BlogPage/BlogPage1x0',
            element: <BlogPageContent1x0/>
          },
          {
            path:'/BlogPage/BlogPage1x1',
            element: <BlogPageContent1x1/> 
          }, 
          {
            path:'/BlogPage/BlogPage2x0',
            element: <BlogPageContent2x0/>
          },
          {
            path:'/BlogPage/BlogPage2x1',
            element:<BlogPageContent2x1/>
          },
          {
            path:'/BlogPage/BlogPageMusic',
            element: <BlogPageMusic/>
          },
          {
            path:'/BlogPage/BlogPage4x0',
            element:<BlogPageContent4x0/>
          },
        ]
      },
      {
        path: '/TinyProjectsPage',
        element: <TinyProjectsPage/>,
        children: [
          {
            path:'/TinyProjectsPage',
            element: <TinyProjectsHomePage/>
          },
        ]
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
