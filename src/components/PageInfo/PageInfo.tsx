
import '@/components/PageInfo/PageInfo.scss'
import type { LeftContent } from '../LeftNavigation/LeftNavigation'
type PageInfoPropType = {
  leftContents: LeftContent[];
  index: number,
  childrenIndex: number,
}
const PageInfo = (prop: PageInfoPropType) => {
  return(
    <div className='page-info'>
        <div className='page-edit-date'>
          本页编辑日期：{prop.leftContents[prop.index].children[prop.childrenIndex].date}
        </div>
    </div>
  )
}
export default PageInfo