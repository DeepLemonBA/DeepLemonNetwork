import '@/BlogPage/BlogPage.scss'
import LeftNavigation from '@/components/LeftNavigation/LeftNavigation';
import { Outlet } from 'react-router-dom';
import musicList from '@/BlogPage/musicRecommendation/musicList';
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
    title: '动漫类',
    type: 'main',
    children:[
      {
        title: '基于Stable Diffusion创作的智乃表情包',
        type: 'sub-title',
        href:'/BlogPage/BlogPage2x0?index=2&childIndex=0',
      }
    ]

  },
  {
    title: '音乐推荐',
    type: 'main',
    children:[]
  }
] 
const BlogPage = () => {

  musicList.forEach((item, index)=>{
    if(leftContents[3].children[index])return;
    leftContents[3].children.push({
      title: item.title,
      type: 'sub-title',
      href: `/BlogPage/BlogPageMusic?index=3&childIndex=${index}`
    });
  });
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