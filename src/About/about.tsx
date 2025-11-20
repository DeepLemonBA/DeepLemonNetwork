import { useState } from 'react';

import '@/About/about.scss'
import '@/BlogPage/BlogPageContent.scss'
import ImageShower from '@/components/ImageShower/ImageShower';

import personalDevices from './personalDevices.tsx';
import personalInfo from './personalInfo.ts';
import Minato1 from '@/assets/About/friendlLink/Minato1.jpg'
const About = () => {

  const [isImageShowerClose, setIsImageShowerClose] = useState<Boolean>(true);
  const [imageShowerArray, setImageShowerArray] = useState<Array<string>>([]);
  function handleImgaeShow(srcArray: Array<string>){
    setIsImageShowerClose(false);
    setImageShowerArray(srcArray);
  }
  return (
    <div className='About'>
      <div className='panel personal-info'>
        <h3>联系方式</h3>
        <div className='personal-info-details'>
          {personalInfo.map((item) => {
            return(
              <a 
                {...(item.linkType === 'website' ? {href : item.link, target: '_blank'} : {})}
                {...(item.link && item.linkType === 'img' ? {onClick: () => handleImgaeShow([item.link])} : {})}
                className='personal-info-item'>
                <div className='personal-info-icon'>
                  <img src={item.platformIconImgSrc}/>
                  <span>{item.platformName}</span>
                </div>
                <div className='personal-info-content'>
                  {item.platformUserName}
                </div>
              </a>      
            )
          })}
        </div>
        {/* <div className = 'waiting' ><HourglassEmptyIcon sx={{fontSize:'2.5rem'}}/><span>敬请期待</span></div> */}
      </div>
      <div className='panel about-the-web-site'>
        <h3>关于本站</h3>
        <p>
          本站是深柠的个人站，该网站建设目的是为了更好地分享自己的人生体验和学习技术的经历。
        </p>
      </div>
      <div className='panel personal-devices'>
        <h3>个人设备</h3>
        <ul className='personal-devices-details'>
          {personalDevices.map((item)=>{
            return(
              <li className='personal-device' 
                onMouseEnter={(e) => {
                  ((e.currentTarget as HTMLLIElement).querySelector(".personal-device-more-info") as HTMLElement).style.bottom = '0';
                }}
                onMouseLeave={(e) => {
                  ((e.currentTarget as HTMLLIElement).querySelector(".personal-device-more-info") as HTMLElement).style.bottom = '-100%';
                }}
              >
                {item.iconElement}
                <div className='personal-device-name'>{item.deviceName}</div>
                <div className='personal-device-more-info'>
                  <div className='personal-device-more-info-content'>
                    {item.deviceDetails.map((childItem, childIndex) => {
                      if(childIndex !== item.deviceDetails.length - 1){
                        return(<>{childItem}<br/></>);
                      }else{
                        return(<>{childItem}</>);
                      }
                    })}
                    <center><a className='blog-link' href={item.deviceLink}>详情页</a></center>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      <div className='panel friends-link'>
        <h3>友情链接</h3>
        <ul className='friends-link-details'>
          <li className='friend-link'>
            <a href='/'><img src = {Minato1}/></a>
            <div className='friend-link-content'>Minato</div>
          </li>

        </ul>
      </div>
      {!isImageShowerClose && <ImageShower imgClose={()=>{setIsImageShowerClose(true)}} inputSrcIndex={0} srcArray={imageShowerArray}/>}
    </div>
    
  )
}
export default About;