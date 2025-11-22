import '@/BlogPage/BlogPage.scss'
import musicList from '@/BlogPage/musicRecommendation/musicList';
import ContentShowLayout from '@/components/ContentShowLayout/ContentShowLayout';
const leftContents = [
  {
    title: '首页',
    type: 'main',
    children:[
      {
        title: '首页',
        type: 'sub-title',
        href: '/BlogPage?index=0childIndex=0'
      },
    ]
  },
  {
    title: '旅游类',
    type: 'main',
    children:[
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      },
      {
        title: 'lorem',
        type: 'sub-title',
        href: '/'
      }
    ]
  },
  {
    title: '动漫类',
    type: 'main',
    children:[
      {
        title: '基于Stable Diffusion创作的智乃表情包',
        type: 'sub-title',
        href:'/BlogPage/BlogPage2x0?index=2&childIndex=0',
      }
    ]

  },
  {
    title: '音乐推荐',
    type: 'main',
    children:[]
  }
] 
const BlogPage = () => {
  musicList.forEach((item, index)=>{
    if(leftContents[3].children[index])return;
    leftContents[3].children.push({
      title: item.title,
      type: 'sub-title',
      href: `/BlogPage/BlogPageMusic?index=3&childIndex=${index}`
    });
  });

  return <ContentShowLayout leftContentsData={leftContents}></ContentShowLayout>
} 
export default BlogPage