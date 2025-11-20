import '@/components/ToDoList/ToDoList.scss'
type ToDoListItemType = {
  content: string,
  status: 'unfinish'|'half-finish'|'finish'
}
type ToDoListPropType = {
  title?:string,
  items:ToDoListItemType[]
}
const ToDoList = (prop:ToDoListPropType) => {
  return(
    <div className='to-do-list-warpper'>
      {prop.title && <h2>{prop.title}</h2>}
      <p className='note'>
        <div>✅——已完成</div>
        <div>⭕️——部分完成</div>
        <div>❌——未完成</div>
      </p>
      <ul className='to-do-list'>
        {prop.items.map((item) => {
          return(
            <li>
              {item.status === 'finish' && '✅'}
              {item.status === 'half-finish' && '⭕️'}
              {item.status === 'unfinish' && '❌'}
              &nbsp;
              {item.content}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
export default ToDoList;
export type {ToDoListPropType, ToDoListItemType};