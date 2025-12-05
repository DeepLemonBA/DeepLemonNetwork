import '@/BlogPage/BlogPageContent.scss'
import '@/BlogPage/BlogPageEnter/BlogPageEnter.scss'
import setContentToLeftNavigationDataHook from '@/hooks/setContentToLeftNavigationData'
import { leftContents } from '../BlogPage';
import { useNavigate } from 'react-router-dom';
const BlogPageEnter = () => {
  const navigate = useNavigate();
  setContentToLeftNavigationDataHook({index:0 ,childIndex:0},null);
  return(
    <div className='blog-page-content' style={{maxWidth:'100%'}}>
      <h1 style={{alignSelf:'flex-start'}}>「深柠网络」博客首页</h1>
      <div className='type-recommendation-warpper'>
        {leftContents.map((item, index) => {
          if(index !== 0){
            return(
              <>
                <h3 className='type-title'>{item.title}</h3>
                {item.children.map((childItem) => {
                  return(
                    <div className='item' onClick={() => {navigate(childItem.href)}}>
                      
                      <div className='info'> 
                        <h3 className='title'>{childItem.title}</h3>
                        {childItem.date && <div className='date'>发布时间：{childItem.date}</div>}
                      </div>
                    </div>
                  )
                })}
              </>
            )
          }
        })}
      </div>
    </div>
  )
}
export default BlogPageEnter;