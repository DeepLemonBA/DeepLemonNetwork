import ContentShowLayout from "@/components/ContentShowLayout/ContentShowLayout"
const leftContents = [
  {
    title: '首页',
    type: 'main',
    children:[
      {
        title: '首页',
        type: 'sub-title',
        href: '/TinyProjectsPage',
        date: ''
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