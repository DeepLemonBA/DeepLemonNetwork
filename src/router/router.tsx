import { createBrowserRouter } from "react-router-dom";
import { lazyRoute } from "@/components/RouteLoading/RouteLoading";

//Layout 是首屏必用的外壳，保持同步加载；
//其余页面都按路由懒加载，访问到才下载对应代码（首屏只需要首页用到的代码）
import Layout from "@/Layout/Layout";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        index: true,
        element: lazyRoute(() => import('@/MainPage/MainPage'))
      },
      {
        path: '/BlogPage',
        element: lazyRoute(() => import('@/BlogPage/BlogPage')),
        children: [
          {
            path: '/BlogPage',
            element: lazyRoute(() => import('@/BlogPage/BlogPageEnter/BlogPageEnter'))
          },
          {
            path: '/BlogPage/Resume',
            element: lazyRoute(() => import('@/BlogPage/BlogPageEnter/Resume/Resume'))
          },
          {
            path:'/BlogPage/BlogPage1x0',
            element: lazyRoute(() => import('@/BlogPage/techProducts/BlogPage1x0'))
          },
          {
            path:'/BlogPage/BlogPage1x1',
            element: lazyRoute(() => import('@/BlogPage/techProducts/BlogPage1x1'))
          },
          {
            path:'/BlogPage/BlogPage2x0',
            element: lazyRoute(() => import('@/BlogPage/animate/BlogPage2x0'))
          },
          {
            path:'/BlogPage/BlogPage2x1',
            element: lazyRoute(() => import('@/BlogPage/animate/BlogPage2x1'))
          },
          {
            path:'/BlogPage/BlogPageMusic',
            element: lazyRoute(() => import('@/BlogPage/musicRecommendation/BlogPageMusic'))
          },
          {
            path:'/BlogPage/BlogPage4x0',
            element: lazyRoute(() => import('@/BlogPage/life/BlogPage4x0'))
          },
          {
            path:'/BlogPage/BlogPage4x1',
            element: lazyRoute(() => import('@/BlogPage/life/BlogPage4x1'))
          },
          {
            path:'/BlogPage/BlogPage5x0',
            element: lazyRoute(() => import('@/BlogPage/Others/BlogPage5x0'))
          },
        ]
      },
      {
        path: '/TinyProjectsPage',
        element: lazyRoute(() => import('@/TinyProjectsPage/TinyProjectsPage')),
        children: [
          {
            path:'/TinyProjectsPage',
            element: lazyRoute(() => import('@/TinyProjectsPage/TinyProjectsHomePage/TinyProjectsHomePage'))
          },
        ]
      },
      {
        path: '/About',
        element: lazyRoute(() => import('@/About/about'))
      },
      {
        path:'*',
        element: lazyRoute(() => import('@/NotFound/NotFound'))
      },

    ]
  },


])
export default router;