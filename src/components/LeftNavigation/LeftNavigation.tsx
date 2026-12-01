import '@/components/LeftNavigation/LeftNavigation.scss'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useRef, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { ContentToLeftNavigationType } from '../ContentShowLayout/ContentShowLayout';
import type { NavigationOfContentItemType } from '../ContentShowLayout/ContentShowLayout';
type LeftContentsChildren = {
  title: string,
  type: string,
  href: string,
  date: string,
  index: number,
}
type LeftContent = {
  title: string,
  type: string,
  children: LeftContentsChildren[],
  index: number,
}
type LeftNavigationProp = {
  leftContents: LeftContent[],
  contentToLeftNavigationData: ContentToLeftNavigationType | null
  ref?: React.RefObject<HTMLElement | null>,
  LayoutRef: React.RefObject<HTMLElement | null>,
  blogSplitterRef?: React.RefObject<HTMLElement | null>,//为了实现拖拽时更新文章内容的目录
  onClick?: () => void
}
type navActiveItem = [number, number];
const LeftNavigation = (prop: LeftNavigationProp) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navTitleHeightPC = useRef<number>(0);
  const navTitleHeightMobile = useRef<number>(0);
  const navSubTitleHeightPC = useRef<number>(0);
  const navSubTitleHeightMobile = useRef<number>(0);
  const prevWindowWidth = useRef<number>(-1);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const navUlElements = useRef<(HTMLUListElement | null)[]>([]);

  const navTitleHeight = useRef<number>(0);
  const navSubTitleHeight = useRef<number>(0);
  const [navActiveItem, setNavActiveItem] = useState<navActiveItem>([0, 0]); 
  const [navFuncitonIndex, setNavFunctionIndex] = useState<number>(0);
  const [activeItemOfNavigationOfContent, setActiveItemOfNavigationOfContent] = useState<number[]>([]);
  function handleClick(mainIndex: number, subIndex: number, href: string){
    setNavActiveItem([mainIndex, subIndex]);
    console.log(href);
    navigate(href);
    if(prop.onClick){
      prop.onClick();
    }
  }
  function handleNavTitleClickWhenToActive(index: number){
    //改变高度
    const subTitleNumber = prop.leftContents[index].children.length;
    navUlElements.current[index]!.style.height = (5 * (subTitleNumber + 1) + navSubTitleHeight.current * subTitleNumber + navTitleHeight.current) + 'px';
    //改变类
    navUlElements.current[index]!.classList.add('active');
  }
  function handleNavTitleClickWhenToNotActive(index: number){
    //改变高度
    navUlElements.current[index]!.style.height = navTitleHeight.current + 'px';
    //改变类
    navUlElements.current[index]!.classList.remove('active');
  }
  function handleNavTitleClick(index: number){
    if(navUlElements.current[index]!.classList.contains('active')){
      handleNavTitleClickWhenToNotActive(index);
    }else{
      handleNavTitleClickWhenToActive(index);
    }
  }
  function resetLeftNavigationLayout(){
    let isNeedReLayout = false;
    if(prevWindowWidth.current === -1){
      if(document.documentElement.offsetWidth <= 900){
        navTitleHeight.current = navTitleHeightMobile.current;
        navSubTitleHeight.current = navSubTitleHeightMobile.current;  
        isNeedReLayout = true;
      }else{
        navTitleHeight.current = navTitleHeightPC.current;
        navSubTitleHeight.current = navSubTitleHeightPC.current;
        isNeedReLayout = true;
      }
    }else if(prevWindowWidth.current <= 900 && document.documentElement.offsetWidth > 900){
      console.log("mobile->pc");
      navTitleHeight.current = navTitleHeightPC.current;
      navSubTitleHeight.current = navSubTitleHeightPC.current;
      isNeedReLayout = true;
    }else if(prevWindowWidth.current > 900 && document.documentElement.offsetWidth <= 900){
      console.log("pc->mobile");
      navTitleHeight.current = navTitleHeightMobile.current;
      navSubTitleHeight.current = navSubTitleHeightMobile.current;  
      isNeedReLayout = true;
    }
    prevWindowWidth.current = document.documentElement.offsetWidth;
    console.log(isNeedReLayout);
    if(isNeedReLayout){
      let index = 0;
      for(const navUlElement of navUlElements.current){
        navUlElement!.style.height = navTitleHeight.current + 'px';
        if(navUlElement!.classList.contains('active')){
          handleNavTitleClickWhenToNotActive(index);
        }
        index++;
      }
    }

  }
  function handleNavFunctionClick(){
    if(navFuncitonIndex === 0){
      setNavFunctionIndex(1)
    }
    else if(navFuncitonIndex === 1) {
      setNavFunctionIndex(0)
    }
  }
  function loadNavigationOfContent(navigationOfContent: NavigationOfContentItemType[],elementPosArray:number[]){
    let tempElementsArray = [];
    let index = 0;
    for(let item of navigationOfContent){
      let tempElement = {
        title: item.title,
        childNode: <></>,
      }
      if(item.children){
        tempElement.childNode = loadNavigationOfContent(item.children,[...elementPosArray, index]);
      }
      tempElementsArray.push(tempElement);
      index++;
    }
    return (
      <ul>
        {tempElementsArray.map((item,index) => {
          const isActive = ![...elementPosArray,index].some((item,index) => item !== activeItemOfNavigationOfContent[index]);
          return(
            <>
              <li data-posArray = {[...elementPosArray,index]} onClick={(e) => handleNavigaitonOfContentClick(e)}><div className = {isActive ? 'title active' : 'title'}>{item.title}</div></li>
              {item.childNode}
            </>
          )
        })}
      </ul>
    )
  }
  function handleNavigaitonOfContentClick(e: React.MouseEvent<HTMLLIElement>) {
    const clickedELement = (e.currentTarget as HTMLElement);
    const clickedElementPosArray = clickedELement.dataset.posarray!.split(',').map(Number);
    const navigationOfContent = prop.contentToLeftNavigationData!.navigationOfContent!;
    let targetELementInContentArea = null;
    if(clickedElementPosArray.length === 1){
      targetELementInContentArea = navigationOfContent[clickedElementPosArray[0]].element;
    }else if(clickedElementPosArray.length === 2){
      targetELementInContentArea = navigationOfContent[clickedElementPosArray[0]].children![clickedElementPosArray[1]].element;
    }else if(clickedElementPosArray.length === 3){
      targetELementInContentArea = navigationOfContent[clickedElementPosArray[0]].children![clickedElementPosArray[1]].children![clickedElementPosArray[2]].element;
    }
    const layoutScrollTop = targetELementInContentArea!.offsetTop + 15;
    prop.LayoutRef.current!.scrollTop = layoutScrollTop;
    setActiveItemOfNavigationOfContent(updateActiveItemOfNavigationOfContent(prop.contentToLeftNavigationData!.navigationOfContent!,[]))
  }
  
  function updateActiveItemOfNavigationOfContent(navigationOfContent: NavigationOfContentItemType[],posArray:number[]){
    for(let i = 0; i < navigationOfContent.length; i++){
      if(navigationOfContent[i].element.offsetTop + 15 > prop.LayoutRef.current!.scrollTop!){
        if(i === 0){
          return [...posArray];
        }else{
          if(navigationOfContent[i-1].children){
            const childPosArray:number[] = updateActiveItemOfNavigationOfContent(navigationOfContent[i-1].children!,[...posArray, i-1]);
            return childPosArray;
          }else{
            return [...posArray, i-1];
          }
        }
      }
    }
    if(navigationOfContent[navigationOfContent.length - 1].children){
      const childPosArray:number[] = updateActiveItemOfNavigationOfContent(navigationOfContent[navigationOfContent.length - 1].children!,[...posArray, navigationOfContent.length - 1]);
      return childPosArray;
    }else{
      return [...posArray, navigationOfContent.length - 1];
    }
  }

  function debounceFunction(Func:Function,interval:number){
    let timeOut: number = 0;
    return (...arg: any[]) => {
      clearTimeout(timeOut);
      timeOut = setTimeout(() => {console.log("sddds"), Func(...arg)} ,interval);
    }
  }

  const debounceUpdateActiveItemOfNavigationOfContent:Function = debounceFunction(() => {setActiveItemOfNavigationOfContent(updateActiveItemOfNavigationOfContent(prop.contentToLeftNavigationData!.navigationOfContent!,[]))} ,50);

  useEffect(() => {
    //获取移动端、桌面端时实际字体高度，来调整导航栏高度
    const tempUl = navUlElements.current[0]!.cloneNode(true);

    ((tempUl as HTMLElement).querySelector('.ulTitle') as HTMLElement).style.padding = '5px 15px';
    ((tempUl as HTMLElement).querySelector('.normalLi') as HTMLElement).style.lineHeight = '2rem';
    ((tempUl as HTMLElement).querySelector('.normalLi') as HTMLElement).style.height = ' 2rem';

    navContainerRef.current!.append(tempUl);

    navTitleHeightPC.current = ((tempUl as HTMLElement).querySelector(".ulTitle")! as HTMLElement).offsetHeight;
    navSubTitleHeightPC.current = ((tempUl as HTMLElement).querySelector(".normalLi")! as HTMLElement).offsetHeight;
    // console.log("pc",navTitleHeightPC.current, navTitleHeightPC.current);
    ((tempUl as HTMLElement).querySelector('.ulTitle') as HTMLElement).style.padding = '15px 15px';
    ((tempUl as HTMLElement).querySelector('.normalLi') as HTMLElement).style.lineHeight = '3rem';
    ((tempUl as HTMLElement).querySelector('.normalLi') as HTMLElement).style.height = ' 3rem';
    navTitleHeightMobile.current = ((tempUl as HTMLElement).querySelector(".ulTitle")! as HTMLElement).offsetHeight;
    navSubTitleHeightMobile.current = ((tempUl as HTMLElement).querySelector(".normalLi")! as HTMLElement).offsetHeight;
    // console.log("mobile",navTitleHeightMobile.current, navTitleHeightMobile.current);
    (tempUl as HTMLElement).remove();
    resetLeftNavigationLayout();
    window.addEventListener('resize', resetLeftNavigationLayout);

  }, [])

  useEffect(() => {
    function handleLayoutMainbodyScroll(){
      debounceUpdateActiveItemOfNavigationOfContent();
    }
    if(prop.contentToLeftNavigationData){
      // console.log("获得到内容页的标号", prop.contentToLeftNavigationData.index,prop.contentToLeftNavigationData.childIndex);
      if(prop.contentToLeftNavigationData?.navigationOfContent){
        prop.LayoutRef.current!.addEventListener('scroll', handleLayoutMainbodyScroll);
        window.addEventListener('resize', handleLayoutMainbodyScroll);
        if(prop.blogSplitterRef){
          prop.blogSplitterRef.current!.addEventListener('mousemove',handleLayoutMainbodyScroll);
        }
        setNavFunctionIndex(1);
      }else{
        setNavFunctionIndex(0);
      }
      setNavActiveItem([prop.contentToLeftNavigationData.index, prop.contentToLeftNavigationData.childIndex]);
    }
    return () => {
      if(prop.contentToLeftNavigationData?.navigationOfContent){
        prop.LayoutRef.current!.removeEventListener('scroll', handleLayoutMainbodyScroll); 
        window.removeEventListener('resize', handleLayoutMainbodyScroll);
        if(prop.blogSplitterRef!.current){
          console.log("页面切换", prop.blogSplitterRef!.current);
          prop.blogSplitterRef!.current!.removeEventListener('mousemove',handleLayoutMainbodyScroll);
        }
      }
    }
  }, [prop.contentToLeftNavigationData,location.pathname])

  return(
    <nav className="blog-nav panel" ref = {prop.ref ? prop.ref : null}>
      <div className='function-title'>
        {navFuncitonIndex === 0 && <>导航</>}
        {navFuncitonIndex === 1 && <>本页内容</>}
      </div>
      <div className='nav-container' style={navFuncitonIndex === 0 ? {display:'block'} :{display:'none'}} ref = {navContainerRef}>
        {prop.leftContents.map((item) => {
          return(
            <ul 
              key = {item.index} 
              ref = {el => {navUlElements.current[item.index] = el}}
            >
              <li 
                className='ulTitle'
                  onClick={() => handleNavTitleClick(item.index)}>
                <h3>{item.title}</h3>
                <span className = 'expand-icon'><ExpandMoreIcon/></span>
              </li>
              {item.children.map((childItem) => {
                return(
                  <li 
                    className = {(item.index === navActiveItem[0] && childItem.index === navActiveItem[1]) ? 'normalLi active' : 'normalLi'} 
                    key={parseInt(item.index.toString() + childItem.index)} 
                    onClick={() => handleClick(item.index, childItem.index, childItem.href)}
                  >
                    {childItem.title}
                  </li>
                )
              })}
            </ul>
          )
        })}
      </div>
      {prop.contentToLeftNavigationData && prop.contentToLeftNavigationData.navigationOfContent && <div className = 'navigation-of-content' style={navFuncitonIndex === 1 ? {display:'block'} : {display:'none'}}>
        {loadNavigationOfContent(prop.contentToLeftNavigationData.navigationOfContent,[])}
      </div>}
      {prop.contentToLeftNavigationData?.navigationOfContent && 
      <button className='navigation-function' onClick={handleNavFunctionClick}>
        {navFuncitonIndex === 0 && <>查看文章导航</>}
        {navFuncitonIndex === 1 && <>查看所有文章</>}
      </button>}
    </nav>
  )
}
export default LeftNavigation
export type {
  LeftContent
}