import '@/components/ContentShowLayout/ContentShowLayout.scss'
import LeftNavigation from '@/components/LeftNavigation/LeftNavigation';
import { Outlet } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { LeftContent } from '@/components/LeftNavigation/LeftNavigation';
import type { LayoutInfoType } from '@/Layout/Layout';

import CommentArea from '../CommentArea/CommentArea';
type ContentShowLayoutPropType = {
  leftContentsData : LeftContent[];
}
type NavigationOfContentItemType = {
  title: string,
  type: 'main' | 'sub' ,
  element: HTMLElement,
  children?: NavigationOfContentItemType[]
}
type ContentToLeftNavigationType = {
  index: number,
  childIndex: number,
  navigationOfContent?: NavigationOfContentItemType[],
}

const ContentShowLayout = (prop: ContentShowLayoutPropType) => {
  
  function resetBlogPageLayout(){
    if(windowPreviousWidth.current > 900 && document.documentElement.clientWidth <= 900){
      blogBody.current!.style.width = '100%'
      blogLeftNavigation.current!.style.width = '100%';
      windowPreviousWidth.current = document.documentElement.clientWidth;
      return;
    }else if(windowPreviousWidth.current <= 900 && document.documentElement.clientWidth > 900){
      blogBody.current!.style.width = 'calc(75% - 20px)';
      blogLeftNavigation.current!.style.width = '25%';
      windowPreviousWidth.current = document.documentElement.clientWidth;
      return;
    }

    if(document.documentElement.clientWidth - windowPreviousWidth.current > 0 || blogBody.current!.offsetWidth > blogBodyMinWidth.current){
      blogBody.current!.style.width = (document.documentElement.clientWidth * 0.8 - blogSplitterRef.current!.offsetWidth - blogLeftNavigation.current!.offsetWidth) + 'px';
    }else{
      blogBody.current!.style.width = '350px';
      blogLeftNavigation.current!.style.width = (document.documentElement.clientWidth * 0.8 - blogSplitterRef.current!.offsetWidth - 350) + 'px'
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
    blogSplitterRef.current!.style.height = blogLeftNavigation.current!.offsetHeight + 'px';
    window.addEventListener('resize', resetBlogPageLayout);
    return () => {
      window.removeEventListener('resize', resetBlogPageLayout);
    }
  },[])
  useEffect(() => {},[])
  const [contentToLeftNavigationData, setContentToLeftNavigationData] = useState<ContentToLeftNavigationType | null>(null);
  const blogLeftNavigation = useRef<HTMLElement>(null);
  const blogSplitterRef = useRef<HTMLDivElement>(null);
  const blogSplitterButton = useRef<HTMLDivElement>(null);
  const blogBody = useRef<HTMLDivElement>(null);
  const blogPage = useRef<HTMLDivElement>(null);

  const layoutMainbodyInfo = useOutletContext<LayoutInfoType>();

  const blogBodyMinWidth = useRef<number>(350);
  const windowPreviousWidth = useRef<number>(0);

  return (
    <div className='blog-page' ref={blogPage}>
      <LeftNavigation 
        leftContents={prop.leftContentsData} 
        ref={blogLeftNavigation}
        contentToLeftNavigationData={contentToLeftNavigationData}
        LayoutRef={layoutMainbodyInfo.LayoutMainBodyRef}
        blogSplitterRef={blogSplitterRef}
      />
      <div className='blog-splitter' ref={blogSplitterRef}>
        <div 
          className='blog-splitter-button' 
          ref={blogSplitterButton}
          onDragStart={(e) => {e.preventDefault()}}
          onMouseDown={handleBlogSplitterButtonMoveEnter}
        >
        </div>
      </div>
      <div>

      </div>
      <div className='blog-body panel' ref = {blogBody}>
        <Outlet context={setContentToLeftNavigationData}/>
        {contentToLeftNavigationData && <CommentArea articleId={'id_'+contentToLeftNavigationData.index + 'x' + contentToLeftNavigationData.childIndex}></CommentArea>}
      </div>
    </div>
  )
} 
export default ContentShowLayout;
export type {
  ContentToLeftNavigationType,
  NavigationOfContentItemType,
}