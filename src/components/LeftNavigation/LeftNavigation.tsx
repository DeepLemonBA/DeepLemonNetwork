import '@/components/LeftNavigation/LeftNavigation.scss'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useRef, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
type LeftContentsChildren = {
  title: string,
  type: string,
  href: string,
}
type LeftContent = {
  title: string,
  type: string,
  children: LeftContentsChildren[]
}
type LeftNavigationProp = {
  leftContents: LeftContent[],
  ref?: React.RefObject<HTMLElement | null>,
  onClick?: () => void
}
type navActiveItem = [number, number];
const LeftNavigation = (prop: LeftNavigationProp) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); 
  const navUlElements = useRef<(HTMLUListElement | null)[]>([]);
  const navTitleHeight = useRef<number>(0);
  const navSubTitleHeight = useRef<number>(0);
  const [ navActiveItem, setNavActiveItem ] = useState<navActiveItem>([0, 0]); 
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
    const titleHeight = (navUlElements.current[0]!.querySelector('.ulTitle') as HTMLElement).offsetHeight;
    const subTitleHeight = (navUlElements.current[0]?.querySelector('.normalLi') as HTMLElement).offsetHeight;
    navTitleHeight.current = titleHeight!;
    navSubTitleHeight.current = subTitleHeight!;
    for(const navULElement of navUlElements.current){
      navULElement!.style.height = navTitleHeight.current + 'px';
    }
  }
  useEffect(() => {
    resetLeftNavigationLayout();
    window.addEventListener('resize', resetLeftNavigationLayout);
    //获取地址并激活对应选项
    if(searchParams.get('index') && searchParams.get('childIndex')){
      const index1 = +searchParams.get('index')!;
      const index2 = +searchParams.get('childIndex')!;
      console.log(index1, index2);
      setNavActiveItem([index1, index2]);
    }
    return () => {
      window.removeEventListener('resize', resetLeftNavigationLayout);
    }
  }, [])

  return(
    <nav className="blog-nav panel" ref = {prop.ref ? prop.ref : null}>
      {prop.leftContents.map((item, index) => {
        return(
          <ul 
            key = {index} 
            ref = {el => {navUlElements.current[index] = el}}
          >
            <li 
              className='ulTitle'
                onClick={() => handleNavTitleClick(index)}>
              <h3>{item.title}</h3>
              <span className = 'expand-icon'><ExpandMoreIcon/></span>
            </li>
            {item.children.map((childItem, childIndex) => {
              return(
                <li 
                  className = {(index === navActiveItem[0] && childIndex === navActiveItem[1]) ? 'normalLi active' : 'normalLi'} 
                  key={parseInt(index.toString() + childIndex)} 
                  onClick={() => handleClick(index, childIndex, childItem.href)}
                >
                  {childItem.title}
                </li>
              )
            })}
          </ul>
        )
      })}
    </nav>
  )
}
export default LeftNavigation
export type {
  LeftContent
}