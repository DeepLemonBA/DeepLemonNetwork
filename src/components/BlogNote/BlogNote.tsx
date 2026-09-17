import '@/components/BlogNote/BlogNote.scss'
// import { useEffect } from 'react'
// import { useRef } from 'react'
type BlogNotePropType = {
  children: React.ReactNode,
  title: string,
}
const BlogNote = (props: BlogNotePropType) => {
  // const note = useRef(null);
  // useEffect(()=>{
  //   let content = props.children.split('|-|');
  // })
  return(
    <div className='note-warpper'>
      <div className='note'>
        <h3>{props.title}:</h3>
        <p>{props.children}</p>
      </div>
    </div>
  )
}
export default BlogNote