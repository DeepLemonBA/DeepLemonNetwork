import '@/BlogPage/BlogPageContent.scss'
import '@/BlogPage/BlogPageEnter/BlogPageEnter.scss'
import testImg from '@/assets/MainPage/facesets/Chino2_00373_.png'
import setContentToLeftNavigationDataHook from '@/hooks/setContentToLeftNavigationData'
const BlogPageEnter = () => {
  setContentToLeftNavigationDataHook({index:0 ,childIndex:0});
  return(
    <div className='blog-page-content' style={{maxWidth:'100%'}}>
      <h1 style={{alignSelf:'flex-start'}}>「深柠网络」博客首页</h1>
      <div className='type-recommendation-warpper'>
        <>
          <h3 className='type-title'>科技产品分享</h3>
          <div className='item'>
            <img src={testImg}/>
            <div className='info'> 
              <h3 className='title'>Macbook Air 13 M4体验<br/>——最具性价比的MacBook</h3>
              <div className='date'>发布时间：2025-11-22</div>
            </div>
          </div>
          <div className='item'>
          <img src={testImg}/>
          <div className='info'> 
            <h3 className='title'>Macbook Air 13 M4体验</h3>
            <div className='date'>发布时间：2025-11-22</div>
          </div>
          </div>      
          <div className='item'>
          <img src={testImg}/>
            <div className='info'> 
              <h3 className='title'>Macbook Air 13 M4体验</h3>
              <div className='date'>发布时间：2025-11-22</div>
            </div>
          </div>   
        </>
        <>
          <h3 className='type-title'>音乐推荐</h3> 
          <div className='item'>
            <img src={testImg}/>
            <div className='info'> 
              <h3 className='title'>Macbook Air 13 M4体验<br/>——最具性价比的MacBook</h3>
              <div className='date'>发布时间：2025-11-22</div>
            </div>
          </div>
          <div className='item'>
          <img src={testImg}/>
          <div className='info'> 
            <h3 className='title'>Macbook Air 13 M4体验</h3>
            <div className='date'>发布时间：2025-11-22</div>
          </div>
          </div>     
        </>
      </div>
    </div>
  )
}
export default BlogPageEnter;