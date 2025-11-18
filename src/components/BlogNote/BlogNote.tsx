import '@/components/BlogNote/BlogNote.scss'
type BlogNotePropType = {
  children: React.ReactNode,
  title: string,
}
const BlogNote = (props: BlogNotePropType) => {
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