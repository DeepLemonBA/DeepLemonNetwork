import { createBrowserRouter } from "react-router-dom";
import Layout from "@/Layout/Layout";
import MainPage from "@/MainPage/MainPage";
import BlogPage from "@/BlogPage/BlogPage";
import TinyProjectsPage from "@/TinyProjectsPage/TinyProjectsPage";
import About from "@/About/about";
import NotFound from "@/NotFound/NotFound";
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
        element:<BlogPage/>
        //children......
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
