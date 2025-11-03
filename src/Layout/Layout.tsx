import { Outlet, useNavigate, useLocation } from "react-router-dom"
import '@/Layout/Layout.scss'
import { useEffect, useRef, useState } from "react";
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
const Layout = () => {
  const location = useLocation();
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

  const menuButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const buttonBackground = useRef<HTMLDivElement>(null);
  const [ currentLocationIndex, setCurrentLocationIndex ] = useState<number>(0);

  
  const navigate = useNavigate();

  return (
    <>
      <header>
        <div className = "header-bar">
          <span className = "LOGO">
            深柠网络
          </span>
          <menu>
            <div className="button-background" ref = {buttonBackground}></div>
            {
              menuItems.map((item, index)=>{
                return(
                  <button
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
        </div>
      </header>
      <Outlet/>
    </>
  )
} 
export default Layout