import '@/NotFound/NotFound.scss'
import img404 from '@/assets/NotFound/404img.png'
import bilibiliIcon from '@/assets/icon/bili_icon.png'
import XIcon from '@/assets/icon/x_icon.png'
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';
const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="not-found-page" >
      <img src={img404}></img>
      <div className='content'>
        <h1>抱歉!<br/>你访问的页面<br/>不存在</h1>
        <p>
          你大概是因为输入了错误的域名才来到这里的。<br/>
          点击下面的按钮可以回到主页喔，<br/>
          当然也可以点击顶部导航栏到你想去的地方。<br/>
          如果疑似网站问题，欢迎通过以下方式进行反馈：
        </p>
        <div className='function'>
          <a className='blog-link' onClick={() => navigate('/')}><HomeIcon sx={{fontSize:'1.5rem'}}/><span>返回首页</span></a>
          <a className='blog-link' href='https://space.bilibili.com/649895638' target='_blank'><img src={bilibiliIcon}></img><span>bilibili联系</span></a>
          <a className='blog-link' href='https://x.com/KafuuChinoDL' target='_blank'><img src={XIcon}></img><span>X联系</span></a>
        </div>
      </div>
    </div>
  )
}
export default NotFound