import { Outlet, useNavigate } from "react-router-dom"
import '@/Layout/Layout.scss'
import { useEffect, useRef, useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import SunnyIcon from '@mui/icons-material/Sunny';
import BedtimeIcon from '@mui/icons-material/Bedtime';
import VerticalAlignTopIcon from '@mui/icons-material/VerticalAlignTop';
import { useLocation } from "react-router-dom";
const menuItems: MenuItem[] = [
  {
    name:'首页',
    path:'/',
  },
  {
    name:'博客',
    path:'/BlogPage?index=0childIndex=0',
  },
  {
    name:'小项目',
    path:'/TinyProjectsPage?index=0childIndex=0',
  },
  {
    name:'关于',
    path:'/About',
    position:50,
  }
];
type MenuItem = {
  name: string,
  path: string,
  position?: number,
}
type LayoutInfoType = {
  LayoutMainBodyRef: React.RefObject<HTMLDivElement | null>
  theme: 'light' | 'dark'
}
const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [ currentLocationIndex, setCurrentLocationIndex ] = useState<number>(0);
  const isPathEffective = useRef<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const currentTheme = localStorage.getItem('deeplemonWebsiteTheme');
    if(currentTheme === 'dark') {return 'dark'}
    else {return 'light'}
  });
  
  //调整主题
  function toggleTheme(){
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('deeplemonWebsiteTheme', theme);
  },[theme])

  /*设置导航栏蓝色底块选中正确的按钮*/
  useEffect(() => {
    function setButtonBackgroundPosition(currentIndex:number){
      console.log("设置", currentIndex, menuButtons.current[currentIndex]!.offsetLeft);
      buttonBackground.current!.style.left = menuButtons.current[currentIndex]!.offsetLeft + 'px';
      isPathEffective.current = true;
      setCurrentLocationIndex(currentIndex);
    }

    //先判断其他部分的路径
    for(let i = 0; i < menuItems.length; i++){
      // console.log(item.path,location.pathname, location.pathname.startsWith(item.path));
      if(menuItems[i].path === '/')continue;
      if(location.pathname.startsWith(menuItems[i].path.split('?')[0])){
        setButtonBackgroundPosition(i);
        buttonBackground.current!.style.opacity = '1';
        break;
      }
    }

    //最后再判断首页
    if(location.pathname === '/'){
      setButtonBackgroundPosition(0);
      buttonBackground.current!.style.opacity = '1';
    }

    if(!isPathEffective.current)buttonBackground.current!.style.opacity = '0';
    backToTop();
  },[currentLocationIndex,location.pathname])

  //也用于scroll和resize事件
  function handleMenuClick(item:MenuItem, index:number){
    setCurrentLocationIndex(index);
    navigate(item.path);
  }
  function handleButtonBackgroundMove(targetElement: HTMLButtonElement, isMouseOut:Boolean){
    if(isMouseOut && !isPathEffective.current){
      buttonBackground.current!.style.opacity = '0';
    }else{
      buttonBackground.current!.style.opacity = '1';
    }    
    buttonBackground.current!.style.left = targetElement.offsetLeft + 'px';
  }
  function handleLayoutMainbodyClick(){
    if(mobileMenuWarpper.current!.classList.contains('active')){
      mobileMenuWarpper.current!.classList.remove('active');
    }
  }
  function backToTop(){
    layoutMainbody.current!.scrollTop = 0;
  }
  const mobileMenuWarpper = useRef<HTMLMenuElement>(null);
  const mobileMenu = useRef<HTMLUListElement>(null);
  const menuButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const buttonBackground = useRef<HTMLDivElement>(null);
  const layoutMainbody = useRef<HTMLDivElement>(null);
  
  
  const LayoutInfo: LayoutInfoType = {
    LayoutMainBodyRef: layoutMainbody,
    theme
  }
 
  return (
    <>
      <header>
        <div className = "header-bar">
          <span className = "LOGO">
            深柠网络
          </span>

          {/*电脑端*/}
          <div className="PC-function-warpper">
            <menu className="PC-menu">
              <div className="button-background" ref = {buttonBackground}></div>
              {
                menuItems.map((item, index)=>{
                  return(
                    <button
                      key = {`menu-item-${index}`}
                      onMouseOut={() => handleButtonBackgroundMove(menuButtons.current[currentLocationIndex]!,true)}
                      onMouseOver={() => handleButtonBackgroundMove(menuButtons.current[index]!,false)}
                      onClick = {() => handleMenuClick(item, index)}
                      ref = {element => {
                        menuButtons.current[index] = element;
                      }}
                    >{item.name}</button>
                  )
                })
              }
            </menu>            
            <div className="headr-bar-function-button" onClick={toggleTheme}>
              {theme === 'light' ? <BedtimeIcon/> : <SunnyIcon/>}
            </div>
            <div className="headr-bar-function-button" onClick={backToTop}>
              <VerticalAlignTopIcon/>
            </div>
          </div>
          {/*移动端*/}

          <menu className = 'mobile-menu-warpper' ref={mobileMenuWarpper}>
            <span className="menu-icon-warpper"><MenuIcon className="menu-icon" onClick={()=>{mobileMenuWarpper.current!.classList.toggle('active')}}/></span>
            <ul className="mobile-menu" ref={mobileMenu}>
              {
                menuItems.map((item, index)=>{
                return(
                  <li
                    key= {`mobile-menu-item-${index}`}
                    onClick = {() => handleMenuClick(item, index)}
                  >{item.name}</li>
                )
              })
              }
            </ul>
          </menu>
        </div>
      </header>
      <div className="layout-mainbody" ref={layoutMainbody} onClick={() => handleLayoutMainbodyClick()}>
        <Outlet context={LayoutInfo}/>
      </div>
    </>
  )
} 
export default Layout
export type {LayoutInfoType}