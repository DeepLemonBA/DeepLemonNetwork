
import '@/components/PageInfo/PageInfo.scss'
import type { LeftContent } from '../LeftNavigation/LeftNavigation'
import { leftContents } from '@/BlogPage/BlogPage';
type PageInfoPropType = {
  leftContents: LeftContent[];
  index: number,
  childrenIndex: number,
}
const PageInfo = (prop: PageInfoPropType) => {
  return(
    <div className='page-info'>
        <div className='page-edit-date'>
          本页编辑日期：
          {leftContents.map((item) => {
            if(item.index === prop.index){
              {
                for(let childItem of item.children){
                  if(childItem.index === prop.childrenIndex){
                    return<>{childItem.date}</>
                  }
                }
              }
            }
          })}
        </div>
    </div>
  )
}
export default PageInfo