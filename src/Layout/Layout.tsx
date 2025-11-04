import { Outlet, useNavigate, useLocation } from "react-router-dom"
import '@/Layout/Layout.scss'
import { useRef, useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';

const menuItems: MenuItem[] = [
  {
    name:'首页',
    path:'/',
  },
  {
    name:'博客',
    path:'/BlogPage',
  },
  {
    name:'小项目',
    path:'/TinyProjectsPage',
  },
  {
    name:'关于',
    path:'/',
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
}
const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  function handleMenuClick(item:MenuItem, index:number){
    setCurrentLocationIndex(index);
    if(location.pathname === item.path){
      console.log("两者域名相等，比较滚动距离");
    }else{
      navigate(item.path);
    }
    
  }
  function handleButtonBackgroundMove(targetElement: HTMLButtonElement){
    console.log(targetElement.offsetLeft);
    buttonBackground.current!.style.left = targetElement.offsetLeft + 'px';
  }
  function handleLayoutMainbodyClick(){
    if(mobileMenuWarpper.current!.classList.contains('active')){
      mobileMenuWarpper.current!.classList.remove('active');
    }
  }

  const mobileMenuWarpper = useRef<HTMLMenuElement>(null);
  const mobileMenu = useRef<HTMLUListElement>(null);
  const menuButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const buttonBackground = useRef<HTMLDivElement>(null);
  const layoutMainbody = useRef<HTMLDivElement>(null);
  
  const [ currentLocationIndex, setCurrentLocationIndex ] = useState<number>(0);
  
  const LayoutInfo: LayoutInfoType = {
    LayoutMainBodyRef: layoutMainbody,
  }

  return (
    <>
      <header>
        <div className = "header-bar">
          <span className = "LOGO">
            深柠网络
          </span>

          {/*电脑端*/}
          <menu className="PC-menu">
            <div className="button-background" ref = {buttonBackground}></div>
            {
              menuItems.map((item, index)=>{
                return(
                  <button
                    key = {`menu-item-${index}`}
                    onMouseOut={() => handleButtonBackgroundMove(menuButtons.current[currentLocationIndex]!)}
                    onMouseOver={() => handleButtonBackgroundMove(menuButtons.current[index]!)}
                    onClick = {() => handleMenuClick(item, index)}
                    ref = {element => {
                      menuButtons.current[index] = element;
                    }}
                  >{item.name}</button>
                )
              })
            }
          </menu>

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