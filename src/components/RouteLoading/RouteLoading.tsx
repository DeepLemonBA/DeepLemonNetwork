import '@/components/RouteLoading/RouteLoading.scss'
import { Suspense, lazy, type ComponentType, type ReactElement } from 'react'

/**
 * 路由懒加载时的占位：切页面时只替换内容区，顶部导航与左侧目录保持不动。
 * 动画风格与评论区的加载动画保持一致（三个跳动圆点）。
 */
const RouteLoading = () => {
  return (
    <div className='route-loading'>
      <span className='loading-dot'></span>
      <span className='loading-dot'></span>
      <span className='loading-dot'></span>
      <span className='loading-text'>页面加载中…</span>
    </div>
  )
}

/**
 * 把「动态导入」变成可以直接放进路由 element 的节点。
 *
 * - lazy 组件在这里、也就是模块加载时创建一次（必须在组件外创建，否则每次渲染都会新建组件导致重复挂载）
 * - 每个路由各自包一层 Suspense，切换页面时只有内容区显示占位，Layout 不重新挂载
 *
 * @param loadComponent 动态导入，如 () => import('@/MainPage/MainPage')
 */
function lazyRoute(loadComponent: () => Promise<{ default: ComponentType }>): ReactElement {
  const LazyComponent = lazy(loadComponent)
  return (
    <Suspense fallback={<RouteLoading />}>
      <LazyComponent />
    </Suspense>
  )
}

export {
  RouteLoading,
  lazyRoute,
}
