import { useEffect, useState } from "react"

const themeHook = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const currentTheme = localStorage.getItem('deeplemonWebsiteTheme');
    if(currentTheme === 'dark') {return 'dark'}
    else {return 'light'}
  });
  function toggleTheme(){
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }
  useEffect(() => {
    console.log("hook正常加载");
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('deeplemonWebsiteTheme', theme);
  },[theme])
  
  return {theme, toggleTheme}
} 
export default themeHook;