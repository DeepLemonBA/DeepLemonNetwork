import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { LayoutInfoType } from '@/Layout/Layout.tsx';

import '@/About/about.scss'
import '@/BlogPage/BlogPageContent.scss'
import ImageShower from '@/components/ImageShower/ImageShower';

import personalDevices from './personalDevices.tsx';
import personalInfo from './personalInfo.ts';
import '@/BlogPage/BlogPageContent.scss'
import ToDoList from '@/components/ToDoList/ToDoList';
import type { ToDoListItemType } from "@/components/ToDoList/ToDoList"
const websiteProjectListData: ToDoListItemType[] = [
  {content:'基本骨架的搭建', status: 'finish'},
  {content:'首页', status: 'finish'},
  {content:'「博客」部分骨架（包括导航栏和内容区）', status: 'finish'},
  {content:'图片查看器', status: 'finish'},
  {content:'「音乐推荐」骨架', status: 'finish'},
  {content:'「关于」页面', status: 'finish'},
  {content:'「小项目」骨架', status: 'finish'},
  {content:'深色模式', status: 'finish'},
  {content:'评论系统', status: 'finish'},
]

const friendsLinkList = [
  {
    name: 'tcdw',
    link: 'https://www.tcdw.net',
    avatar: 'https://avatars.githubusercontent.com/u/8687182?v=4',
  },
  {
    name: '耀',
    link: 'https://www.250king.top',
    avatar: 'https://avatars.githubusercontent.com/u/61256966?v=4',
  },
  {
    name: 'Nekro’s SEKAI',
    link: 'https://www.nekro.top/',
    avatar: 'https://avatars.githubusercontent.com/u/90670998?v=4',
  },
  {
    name: '小涵Naiwenel',
    link: 'https://www.naiwenel.com/',
    avatar: 'https://avatars.githubusercontent.com/u/89262123?v=4',
  },
  {
    name: '雾小蒜',
    link: 'https://ciallovo.top/',
    avatar: 'https://avatars.githubusercontent.com/u/160602875?v=4',
  },
  
];
const About = () => {

  const [isImageShowerClose, setIsImageShowerClose] = useState<Boolean>(true);
  const [imageShowerArray, setImageShowerArray] = useState<Array<string>>([]);
  const layoutMainbodyInfo = useOutletContext<LayoutInfoType>();
  function handleImgaeShow(srcArray: Array<string>){
    setIsImageShowerClose(false);
    setImageShowerArray(srcArray);
  }
  useEffect(()=>{
    console.log("关于页面->主题改变了");
  },[document.documentElement.dataset.theme])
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
                  <img src={layoutMainbodyInfo.theme === 'dark' && item.platformIconImgSrcDark ? item.platformIconImgSrcDark : item.platformIconImgSrc}/> 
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
      {/* <div className='panel about-the-web-site'>
        <h3>关于本站</h3>
        <p>
          本站是深柠的个人站，该网站建设目的是为了更好地分享自己的人生体验和学习技术的经历。
        </p>
      </div> */}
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
                    {item.deviceLink && <center><a className='blog-link' href={item.deviceLink}>详情页</a></center>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      <div className='panel friends-link'>
        <h3>「友情链接」</h3>
        <ul className='friends-link-details'>
          {!friendsLinkList ? <div>暂时木有连接，可以找我添加w</div> : friendsLinkList.map((friend)=>{
            return(
              <li className='friend-link'>
                <a href={friend.link}><img src = {friend.avatar}/></a>
                <div className='friend-link-content'>{friend.name}</div>
              </li> 
            )
          })}

        </ul>
      </div>
      <div className='panel website-intro'>
        <div className='blog-page-content'>
          <h2 style={{alignSelf:'self-start'}}>关于「深柠网络」的博客</h2>
          <h3>以下内容是2025年12月写的:</h3>
          <p>欢迎来到「深柠网络」</p>
          <p>这是我自己手写的第一份个人站，使用了React+TS的技术栈，除此之外只用了mui的图标库，为了保持自己的风格并没有大规模采用antD框架或者mui框架的组件，基本是一个纯前端博客，为什么是“基本呢”？这是为了实现b站视频的抓取，而b站的api并不支持跨域请求，加之使用nodejs+express写一个简单的后端并不复杂，所以我便自建后端来转发b站的请求，当然我也考虑到了b站自己的iframe框架，不过最后没采用。目前来说除了获取b站视频需要借助后端以外（本站所有视频如未说明均从b站抓取），其他部分均为纯前端。</p>
          <p>这份博客是作为我第一个正儿八经的项目经历去写的，当然这样的一个小项目可能并无法满足当今卷成麻花的前端面试的需要。不过我自上大学就想有一个自己的网站，后面在X等平台一直分享自己的生活，发现自己的确需要一个能够很好地展示自己个性和长段思考的网站，所以哪怕不是出于功利地“找实习”或者“找工作”的目的，我也的确想有这样一个网站。现在算是圆了梦吧</p>
          <p>
            我也看到了各路大神自己的个人站或者博客，写的真的很绚丽，感觉自己写网站的还是太朴素了，但是我对那种特别绚丽的网页也不是特别感冒，加上自己能力确实有限，所以也就无所谓啦，以后慢慢修就行。
          </p>
          <p>给个博客的To Do List吧，方便各位浏览博客有什么功能的同时，也算是方便督促自己有计划地完成项目，当然你们看到的时候应该基本都完成了：</p>
          <ToDoList title='个人站施工计划表' items={websiteProjectListData}/>
          <p>
            关于博客就介绍到这里吧，想要浏览其他的具体内容，请在左侧的菜单栏中自行选择，也欢迎通过「关于」页面的各种联系方式联系我，建议优先通过<b>b站私信、X私信</b>联系我哦～
          </p>
          <h3>以下内容是2026年09月写的：</h3>
          <p>后面引入了评论系统，评论系统的ui和一部分接口都写好了，但是后面状态直线下滑，就大概10个月没管了，最近因为已经进入大四，要找工作或者实习，就想着赶快把这个网站上线了，为了快速上线后端基本上都是用Deepseek Harness写的（当然我本来也不太会后端），只能说现在ai太强大了......</p>
          <p>总之欢迎各种访问、测试，如果有bug欢迎反馈</p>
        </div>
      </div>
      {!isImageShowerClose && <ImageShower imgClose={()=>{setIsImageShowerClose(true)}} inputSrcIndex={0} srcArray={imageShowerArray}/>}

    </div>
    
  )
}
export default About;