import '@/BlogPage/BlogPage.scss'
import LeftNavigation from '@/components/LeftNavigation/LeftNavigation';
import { Outlet } from 'react-router-dom';
import musicList from '@/BlogPage/musicRecommendation/musicList';
import { useEffect, useRef } from 'react';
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
  function resetBlogPageLayout(){
    if(windowPreviousWidth.current > 900 && document.documentElement.clientWidth <= 900){
      blogBody.current!.style.width = '100%'
      blogLeftNavigation.current!.style.width = '100%';
      windowPreviousWidth.current = document.documentElement.clientWidth;
      return;
    }else if(windowPreviousWidth.current <= 900 && document.documentElement.clientWidth > 900){
      console.log("test");
      blogBody.current!.style.width = 'calc(75% - 20px)';
      blogLeftNavigation.current!.style.width = '25%';
      windowPreviousWidth.current = document.documentElement.clientWidth;
      return;
    }

    if(document.documentElement.clientWidth - windowPreviousWidth.current > 0 || blogBody.current!.offsetWidth > blogBodyMinWidth.current){
      blogBody.current!.style.width = (document.documentElement.clientWidth * 0.8 - blogSplitter.current!.offsetWidth - blogLeftNavigation.current!.offsetWidth) + 'px';
    }else{
      blogBody.current!.style.width = '350px';
      blogLeftNavigation.current!.style.width = (document.documentElement.clientWidth * 0.8 - blogSplitter.current!.offsetWidth - 350) + 'px'
    }
    windowPreviousWidth.current = document.documentElement.clientWidth;
    return;
  }
  function handleBlogSplitterButtonMoveEnter(e: React.MouseEvent){
    const initialMouseX = e.clientX;
    const blogLeftNavigationWidth = blogLeftNavigation.current!.offsetWidth;
    const blogBodyWidth = blogBody.current!.offsetWidth;

    function handleBlogSplitterButtonMoveing(movingEvent: MouseEvent){
      let vectorValue = movingEvent.clientX - initialMouseX;
      if(blogBody.current!.offsetWidth > blogBodyMinWidth.current || blogBodyWidth - vectorValue > 350){
        blogLeftNavigation.current!.style.width = (blogLeftNavigationWidth + vectorValue) + 'px';
        blogBody.current!.style.width = (blogBodyWidth - vectorValue) + 'px';
      }
    }
    document.documentElement.addEventListener('mousemove', handleBlogSplitterButtonMoveing);
    document.documentElement.addEventListener('mouseup', () => {
      document.documentElement.removeEventListener('mousemove', handleBlogSplitterButtonMoveing);
    })
  }
  useEffect(() => {
    // console.log(blogLeftNavigation.current);
    windowPreviousWidth.current = document.documentElement.clientWidth;
    blogSplitter.current!.style.height = blogLeftNavigation.current!.offsetHeight + 'px';
    window.addEventListener('resize', resetBlogPageLayout);
    return () => {
      window.removeEventListener('resize', resetBlogPageLayout);
    }
  },[])

  const blogLeftNavigation = useRef<HTMLElement>(null);
  const blogSplitter = useRef<HTMLDivElement>(null);
  const blogSplitterButton = useRef<HTMLDivElement>(null);
  const blogBody = useRef<HTMLDivElement>(null);
  const blogBodyMinWidth = useRef<number>(350);
  const windowPreviousWidth = useRef<number>(0);

  return (
    <div className="blog-page">
      <LeftNavigation leftContents={leftContents} ref={blogLeftNavigation}/>
      <div className='blog-splitter' ref={blogSplitter}>
        <div 
          className='blog-splitter-button' 
          ref={blogSplitterButton}
          onDragStart={(e) => {e.preventDefault()}}
          onMouseDown={handleBlogSplitterButtonMoveEnter}
        >
          </div>
      </div>
      <div className="blog-body panel" ref = {blogBody}>
        <Outlet/>
      </div>
    </div>
  )
} 
export default BlogPage