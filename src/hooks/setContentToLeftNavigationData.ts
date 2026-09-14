import { useEffect, type RefObject } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { ContentToLeftNavigationType, NavigationOfContentItemType } from '@/components/ContentShowLayout/ContentShowLayout';
function setContentToLeftNavigationDataHook(data:ContentToLeftNavigationType,blogElement:RefObject<HTMLDivElement | null> | null){
  const setContentToLeftNavigationData = useOutletContext<React.Dispatch<React.SetStateAction<ContentToLeftNavigationType>>>();
  function getNavigationOfContent(elementsList:HTMLElement[], dataList: NavigationOfContentItemType[], type: 'main' | 'sub', startIndex:number){
    for(let i = startIndex; i < elementsList.length;){
      let flag = true;
      let tempContentItem: NavigationOfContentItemType = {
        title: elementsList[i].textContent,
        type,
        element:elementsList[i],
      }
      if(i + 1 === elementsList.length){
        dataList.push(tempContentItem);
        return elementsList.length;
      }

      if(
        (elementsList[i].classList.contains('h3title') && elementsList[i+1].classList.contains('h4title')) ||
        (elementsList[i].classList.contains('h4title') && elementsList[i+1].classList.contains('minTitle'))
      ){
        tempContentItem.children = [];
        i = getNavigationOfContent(elementsList, tempContentItem.children, 'sub', i+1);
        flag = false;
      }else{
        i++;
      }
      
      dataList.push(tempContentItem);

      if(flag){
        if(
          (elementsList[i-1].classList.contains('h3title') && !elementsList[i]) ||
          (elementsList[i-1].classList.contains('h4title') && elementsList[i].classList.contains('h3title') ||
          (elementsList[i-1].classList.contains('minTitle') && elementsList[i].classList.contains('h4title'))
        )
        ){
          return i;
        }
      }
    }
    return elementsList.length;
  }
  useEffect(()=>{
    if(blogElement){
      let navigationOfContent: NavigationOfContentItemType[] = [];
      const titleELements = (Array.from(blogElement.current!.querySelectorAll('.h3title, .h4title, .minTitle')) as HTMLElement[]);
      getNavigationOfContent(titleELements,navigationOfContent,'main',0);
      data.navigationOfContent = navigationOfContent;
    }
    setContentToLeftNavigationData(data);
  },[data])
} 
export default setContentToLeftNavigationDataHook;
//用于音乐页面，音乐页面要求