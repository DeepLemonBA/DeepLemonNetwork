import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import '@/About/about.scss'
const About = () => {
  return (
    <div className = 'About'>
      <div className='panel personal-info'>
        <h2>联系方式</h2>
        <div className = 'waiting' ><HourglassEmptyIcon sx={{fontSize:'2.5rem'}}/><span>敬请期待</span></div>
      </div>
      <div className='panel about-the-web-site'>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          本站是深柠的个人站，该网站建设目的是为了更好地分享自己的人生体验和学习技术的经历，也作为面试阶段的项目经历。
      </div>
      <div className='panel friend-links'>
        <h2>友情链接</h2>
        <div className='waiting'><HourglassEmptyIcon sx={{fontSize:'2.5rem'}}/><span>敬请期待</span></div>
      </div>
    </div>
  )
}
export default About;