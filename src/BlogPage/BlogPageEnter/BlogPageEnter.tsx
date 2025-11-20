import '@/BlogPage/BlogPageContent.scss'
import { websiteProjectListData } from './data';
import ToDoList from '@/components/ToDoList/ToDoList';
const BlogPageEnter = () => {
  return(
    <div className='blog-page-content'>
      <h2 style={{alignSelf:'self-start'}}>关于「深柠网络」的博客</h2>
      <h3 style={{alignSelf:'self-start'}}>⬅️Tips：想要直接开启浏览，直接在左侧选择内容即可</h3>
      <p>欢迎来到「深柠网络」的博客部分。</p>
      <p>这是我自己手写的第一份博客，使用了React+TS的技术栈，除此之外只用了mui的图标库，为了保持自己的风格并没有大规模采用antD框架或者mui框架的组件，基本是一个纯前端博客，为什么是“基本呢”？这是为了实现b站视频的抓取，而b站的api并不支持跨域请求，加之使用nodejs+express写一个简单的后端并不复杂，所以我便自建后端来转发b站的请求，当然我也考虑到了b站自己的iframe框架，不过最后没采用。目前来说除了获取b站视频需要借助后端以外（本站所有视频如未说明均从b站抓取），其他部分均为纯前端。</p>
      <p>这份博客是作为我第一个正儿八经的项目经历去写的，当然这样的一个小项目可能并无法满足当今卷成麻花的前端面试的需要。不过我自上大学就想有一个自己的网站，后面在X等平台一直分享自己的生活，发现自己的确需要一个能够很好地展示自己个性和长段思考的网站，所以哪怕不是出于功利地“找实习”或者“找工作”的目的，我也的确想有这样一个网站。现在算是圆了梦吧</p>
      <p>
        我也看到了各路大神自己的个人站或者博客，写的真的很绚丽，感觉自己写网站的还是太朴素了，但是我对那种特别绚丽的网页也不是特别感冒，加上自己能力确实有限，所以也就无所谓啦，以后慢慢修就行。
      </p>
      <p>给个博客的To Do List吧，方便各位浏览博客有什么功能的同时，也算是方便督促自己有计划地完成项目，当然你们看到的时候应该基本都完成了：</p>
      <ToDoList title='个人站施工计划表' items={websiteProjectListData}/>
      <p>
        关于博客就介绍到这里吧，想要浏览其他的具体内容，请在左侧的菜单栏中自行选择，也欢迎通过「关于」页面的各种联系方式联系我，建议优先通过<b>b站私信、X私信</b>联系我哦～
      </p>
    </div>
  )
}
export default BlogPageEnter;