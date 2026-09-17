import musicList from '@/BlogPage/musicRecommendation/musicList';
import ContentShowLayout from '@/components/ContentShowLayout/ContentShowLayout';
const leftContents = [
  {
    title: '首页和简历',
    type: 'main',
    index: 0,
    children:[
      {
        title: '首页',
        type: 'sub-title',
        href: '/BlogPage',
        date: '2025-12-04',
        index: 0,
      },
      {
        title: '简历',
        type: 'sub-title',
        href: '/BlogPage/Resume',
        date: '2026-09-13',
        index: 1,
      }
    ]
  },
  {
    title: '科技产品',
    type: 'main',
    index: 1,
    children:[
      {
        title: 'MacBook Air M4使用体验',
        type: 'sub-title',
        href: '/BlogPage/BlogPage1x0',
        date: '2025-12-01',
        index: 0,
      },
      {
        title: 'iPhone 17使用体验',
        type: 'sub-title',
        href: '/BlogPage/BlogPage1x1',
        date: '2025-12-05',
        index: 1,
      }
    ]
  },
  {
    title: '动漫相关',
    type: 'main',
    index: 2,
    children:[
      {
        title: '基于Stable Diffusion创作的智乃表情包',
        type: 'sub-title',
        href:'/BlogPage/BlogPage2x0',
        date: '2025-11-11',
        index: 0,
      },
      {
        title: '2025年12月4日智乃生日庆贺',
        type: 'sub-title',
        href:'/BlogPage/BlogPage2x1',
        date: '2025-12-05',
        index: 1,
      }
    ]

  },
  {
    title: '音乐推荐',
    type: 'main',
    index: 3,
    children:[]
  },
  {
    title:'生活相关',
    type:'main',
    index: 4,
    children:[
      {
        title:'博客咕了10个月以后新生感悟',
        type:'sub-title',
        href:'/BlogPage/BlogPage4x1',
        date:'2026-09-15',
        index: 1,
      },
      {
        title:'无锡市烤肉 & 火锅店推荐 #1',
        type:'sub-title',
        href:'/BlogPage/BlogPage4x0',
        date:'2025-12-07',
        index: 0,
      },
    ]
  },
  {
    title:'其他',
    type:'main',
    index: 5,
    children:[
      {
        title:'硅谷的科技宅名媛',
        type:'sub-title',
        href:'/BlogPage/BlogPage5x0',
        date:'2026-09-17',
        index: 0,
      },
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
      date: item.date,
      index
    });
  });

  return <ContentShowLayout leftContentsData={leftContents}></ContentShowLayout>
} 
export default BlogPage
export {
  leftContents
}