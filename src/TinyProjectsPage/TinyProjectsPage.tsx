import ContentShowLayout from "@/components/ContentShowLayout/ContentShowLayout"
const leftContents = [
  {
    title: '首页',
    type: 'main',
    index: 0,
    children:[
      {
        title: '首页',
        type: 'sub-title',
        href: '/TinyProjectsPage',
        date: '',
        index: 0,
      },
    ]
  },
]
const TinyProjectsPage = () => {
  return (
    <ContentShowLayout leftContentsData={leftContents}></ContentShowLayout>
  )
} 
export default TinyProjectsPage