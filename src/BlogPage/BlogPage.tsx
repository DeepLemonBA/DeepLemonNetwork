import '@/BlogPage/BlogPage.scss'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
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
    title: '其他',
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
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      }
    ]
  },
] 
const BlogPage = () => {


  function handleNavTitleClickWhenToActive(index: number){
    //改变高度
    const subTitleNumber = leftContents[index].children.length;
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
    console.log("标题被点击了");
    if(navUlElements.current[index]!.classList.contains('active')){
      
      handleNavTitleClickWhenToNotActive(index);
    }else{
      handleNavTitleClickWhenToActive(index);
    }
  }


  const navUlElements = useRef<(HTMLUListElement | null)[]>([]);
  const navTitleHeight = useRef<number>(0);
  const navSubTitleHeight = useRef<number>(0);
  useEffect(() => {
    //获取左侧导航栏标题和副标题的高度
    const titleHeight = (navUlElements.current[0]!.querySelector('.ulTitle') as HTMLElement).offsetHeight;
    const subTitleHeight = (navUlElements.current[0]?.querySelector('.normalLi') as HTMLElement).offsetHeight;
    navTitleHeight.current = titleHeight!;
    navSubTitleHeight.current = subTitleHeight!;
    for(const navULElement of navUlElements.current){
      navULElement!.style.height = navTitleHeight.current + 'px';
    }
  }, [])

  return (
    <div className="blog-page">
      <nav className="blog-nav panel">
        {leftContents.map((item, index) => {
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
                  <li className = 'normalLi' key={parseInt(index.toString() + childIndex)}>{childItem.title}</li>
                )
              })}
            </ul>
          )
        })}
      </nav>
      <div className="blog-body panel"></div>
    </div>
  )
} 
export default BlogPage