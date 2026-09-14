import '@/BlogPage/BlogPage.scss'
import musicList from '@/BlogPage/musicRecommendation/musicList';
import ContentShowLayout from '@/components/ContentShowLayout/ContentShowLayout';
const leftContents = [
  {
    title: '首页和简历',
    type: 'main',
    children:[
      {
        title: '首页',
        type: 'sub-title',
        href: '/BlogPage',
        date: '2025-12-04'  
      },
      {
        title: '简历',
        type: 'sub-title',
        href: '/BlogPage/Resume',
        date: '2026-09-13'
      }
    ]
  },
  {
    title: '科技产品',
    type: 'main',
    children:[
      {
        title: 'MacBook Air M4使用体验',
        type: 'sub-title',
        href: '/BlogPage/BlogPage1x0',
        date: '2025-12-01'
      },
      {
        title: 'iPhone 17使用体验',
        type: 'sub-title',
        href: '/BlogPage/BlogPage1x1',
        date: '2025-12-05',
      }
    ]
  },
  {
    title: '动漫相关',
    type: 'main',
    children:[
      {
        title: '基于Stable Diffusion创作的智乃表情包',
        type: 'sub-title',
        href:'/BlogPage/BlogPage2x0',
        date: '2025-11-11'
      },
      {
        title: '2025年12月4日智乃生日庆贺',
        type: 'sub-title',
        href:'/BlogPage/BlogPage2x1',
        date: '2025-12-05'
      }
    ]

  },
  {
    title: '音乐推荐',
    type: 'main',
    children:[]
  },
  {
    title:'生活相关',
    type:'main',
    children:[
      {
        title:'无锡市烤肉 & 火锅店推荐 #1',
        type:'sub-title',
        href:'/BlogPage/BlogPage4x0',
        date:'2025-12-07',
      }
    ]
  }  
] 
const BlogPage = () => {
  musicList.forEach((item, index)=>{
    if(leftContents[3].children[index])return;
    leftContents[3].children.push({
      title: item.title,
      type: 'sub-title',
      href: `/BlogPage/BlogPageMusic?index=3&childIndex=${index}`,
      date: item.date
    });
  });

  return <ContentShowLayout leftContentsData={leftContents}></ContentShowLayout>
} 
export default BlogPage
export {
  leftContents
}