import '@/BlogPage/BlogPageContent.scss'
import LazyImage from '@/components/LazyImage/LazyImage';
import { leftContents } from '../BlogPage';
import PageInfo from '@/components/PageInfo/PageInfo';
import { Swiper,SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import setContentToLeftNavigationDataHook from "@/hooks/setContentToLeftNavigationData";
import { getThumbnailUrls } from '@/utils/imageSource';
import type { ImageModule } from '@/utils/imageSource';
import Amap from '@/components/Amap/Amap';
//@ts-ignore
import 'swiper/css/bundle'
const images = import.meta.glob<ImageModule>('@/assets/BlogPage/BlogPage2x1/*.webp', { eager: true });
const imagesGroup1 = import.meta.glob<ImageModule>('@/assets/BlogPage/BlogPage2x1/imgGroup1/*.webp', { eager: true });
const imagesUrl = getThumbnailUrls(images)
const imagesGroup1Url = getThumbnailUrls(imagesGroup1)

const BlogPageContent2x1 = () => {
  setContentToLeftNavigationDataHook({index:2,childIndex:1}, null)
  return (
    <div className = 'blog-page-content'>
       <h2>2025年12月4日智乃生日庆贺</h2>
       <p>又到了一年一度的智乃生日了，2025年的智乃生日有富哥租了上海百联zx为智乃庆生，在无锡上学的也想过要不要去上海给智乃庆生，后来想了想，去一趟上海只是为了看一个大屏幕，还是算了，而且我一个月前刚带着智乃玩偶去过上海。</p>
       <div className='swiper-image'>
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{clickable:true}}
          loop={true}
          simulateTouch
        >
          {imagesUrl.map((_,index)=>{
            if((index >= 0 && index <= 1)){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图1'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组1 上海百联ZX的智乃生贺图</div>
       </div>
       <Amap position={[121.483254,31.237161]} name='上海百联zx'/>
       <p>然后我就在想，怎么给智乃庆生呢？点一杯卡布奇诺？似乎我也不是很喜欢，还是出去吃一顿比较好的吧，然后我就在晚上的时候去了一家烤肉店，给智乃拍了几张生日庆贺照。</p>
       <div className='swiper-image'>
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{clickable:true}}
          loop={true}
          simulateTouch
        >
          {imagesUrl.map((_,index)=>{
            if((index >= 2 && index <= 4)){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图2'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组2 带着智乃出来吃烤肉</div>
       </div>
       <p>还是不错，这也是我第一次在外面吃饭的时候，把玩偶放在自己的对面，也算是跟智乃约会了吧（笑）。</p>
       <p>跟智乃“约会”结束以后，我就回宿舍了，然后我用ai画了几张生日贺图。</p>
       <div className='swiper-image'>
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{clickable:true}}
          loop={true}
          simulateTouch
        >
          {imagesGroup1Url.map((_,index)=>{
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesGroup1Url[index]} alt='图3'/></div></SwiperSlide>
          })}
        </Swiper>
        <div className='common-image-description'>图组3 生成的智乃生日图（原图）</div>
       </div>
       <p>果然智乃还是一如既往的可爱呢。。。。。。作为一个从2017年就开始喜欢智乃，并由喜欢智乃这一契机进入二次元圈子的我，现在仍然非常喜欢智乃，她实在是太可爱了！希望以后能找到智乃这样的女朋友（笑）。</p>
       <PageInfo leftContents={leftContents} index={2} childrenIndex={1}/>
    </div>
  )
}
export default BlogPageContent2x1;