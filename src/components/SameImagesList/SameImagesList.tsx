import '@/components/SameImagesList/SameImagesList.scss'
import LazyImage from '@/components/LazyImage/LazyImage';
import { useState } from 'react';

type SameImagesListPropType = {
  imagesUrl: string[],
  onClickOfEachImage?: (index:number) => void,
}

//每次展示的图片数量：先渲染这一批，图片全部都在首屏内时才不会有几十张大图同时下载
const PAGE_SIZE = 12;

const SameImagesList = (prop: SameImagesListPropType) => {
  const [ visibleCount, setVisibleCount ] = useState<number>(PAGE_SIZE);
  const visibleImages = prop.imagesUrl.slice(0, visibleCount);
  const hasMoreImages = visibleCount < prop.imagesUrl.length;

  return(
    <>
      <ul className = "square-pictures-warpper">
        {visibleImages.map((item, index) => {
          return (
              <li 
                key = {index} className='picture-warpper' 
                onClick={() => {
                  if(prop.onClickOfEachImage){
                    //传回在原数组中的下标，保证图片查看器打开的是正确的那张
                    prop.onClickOfEachImage(index);
                    return;
                  }else{
                    return;
                  }
                }}>
                  {/* 列表里的缩略图用展示图（webp）并懒加载，点开查看时才加载原图 */}
                  <LazyImage src = {item} alt={`图片${index + 1}`}/>
              </li>
            )
          })
        }
      </ul>
      {hasMoreImages &&
        <div className='same-images-list-more'>
          <button
            className='blog-button'
            onClick={() => setVisibleCount(previous => previous + PAGE_SIZE)}
          >
            查看更多图片（还有{prop.imagesUrl.length - visibleCount}张）
          </button>
        </div>
      }
    </>
  )
}
export default SameImagesList;
