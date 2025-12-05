import './SorryPage.scss'
import chinoSorryImg from '@/assets/SorryPage/chino_sorry.png'
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';
const SorryPage = () => {
  const navigate = useNavigate();
  return (
    <div className="sorry-page">
      <img src={chinoSorryImg}></img>
      <h1>抱歉，这里暂时什么都木有</h1>
      <a className='blog-link' onClick={() => navigate('/')}><HomeIcon sx={{fontSize:'1.5rem'}}/><span>返回本站首页</span></a>
    </div>
  )
}
export default SorryPage