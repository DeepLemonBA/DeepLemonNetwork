import '@/BlogPage/BlogPage.scss'
import LeftNavigation from '@/components/LeftNavigation/LeftNavigation';
import { Outlet } from 'react-router-dom';
const leftContents = [
  {
    title: '技术类',
    type: 'main',
    children:[
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      }
    ]
  },
  {
    title: '旅游类',
    type: 'main',
    children:[
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      }
    ]
  },
  {
    title: '其他',
    type: 'main',
    children:[
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      }
    ]
  },
  {
    title: '动漫类',
    type: 'main',
    children:[
      {
        title: '基于Stable Diffusion创作的智乃表情包',
        type: 'sub-title',
        href:'/BlogPage/BlogPage1xxx3xxx0',
      }
    ]

  }
] 
const BlogPage = () => {
  return (
    <div className="blog-page">
      <LeftNavigation leftContents={leftContents}/>
      <div className="blog-body panel">
        <Outlet/>
      </div>
    </div>
  )
} 
export default BlogPage