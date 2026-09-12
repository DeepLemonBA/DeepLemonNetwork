import setContentToLeftNavigationDataHook from "@/hooks/setContentToLeftNavigationData";
import '@/BlogPage/BlogPageContent.scss'
import LazyImage from '@/components/LazyImage/LazyImage';
import { getThumbnailUrls } from '@/utils/imageSource';
import type { ImageModule } from '@/utils/imageSource';
import PageInfo from '@/components/PageInfo/PageInfo';
import BlogNote from '@/components/BlogNote/BlogNote';
import { useRef } from "react";
import { leftContents } from '../BlogPage';
const images = import.meta.glob<ImageModule>('@/assets/BlogPage/BlogPage1x1/*.webp', { eager: true });
const imagesUrl = getThumbnailUrls(images);
const BlogPageContent1x1 = () => {
  const blogPageContentRef = useRef<HTMLDivElement>(null);
  setContentToLeftNavigationDataHook({index:1,childIndex:1},blogPageContentRef)
  return(
    <div className = 'blog-page-content' ref = {blogPageContentRef}>
      <h2>iPhone 17 使用体验</h2>
      <BlogNote title='阅读前注意'>
        本文章为主观使用体验分享，并非客观评测。主要对比对象为我之前的手机iPhone 15 Pro
      </BlogNote>
      <h3 className='title-bottom-line h3title'>Part1 购买缘由</h3>
      <p>购买iPhone 17并没有什么特别的缘由，仅仅是因为我上一部手机iPhone 15 Pro被晾衣杆正击屏幕，导致屏幕出现彩条，加上听闻iPhone 17有高刷屏，起步256gb存储，还是挺香的。跟父母沟通以后，找父母要了6000块钱换iPhone 17。顺便多说一句，我手机购买于iPhone 17一个半月的时候，此时京东上面的iPhone 17不光维持着5999的原价，而且需要等待一周以上才能送上门，我索性直接去Apple 无锡恒隆广场购买了。也算是我第一次在Apple Store直营店购买iPhone</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[0]} alt='图1'/>
        <div className='common-image-description'>图1.1 屏幕出现彩条的iPhone 15 Pro</div>
      </div>
      <div className='common-image'>
        <LazyImage src={imagesUrl[1]} alt='图2'/>
        <div className='common-image-description'>图1.2 砸坏屏幕的晾衣杆</div>
      </div>
      <h3 className='title-bottom-line h3title'>Part2 使用体验</h3>
      <p>总体来讲iPhone 17给我的感受还是非常棒的。我这次选择的是薰衣草紫的颜色，照片里看着不是很明显，但是这种淡淡的紫色是颇具质感的。我刚买到手机，还没有带上壳的时候，我会专门去欣赏iPhone 17的手机背面。</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[2]} alt='图3'/>
        <div className='common-image-description'>图2.1 新手机iPhone 17</div>
      </div>
      <p>后面我了解到iPhone 17新增了抗反射涂层，不过在我了解到这一信息的时候，我已经买了新膜给手机贴上了。我在手机买了之后不到3小时就给手机买了手机膜，为什么买的这么急呢？因为我的iPhone 15 Pro就是在没有膜的情况下，被晾衣杆砸到以后屏幕崩坏的。因此哪怕我知道了iPhone 17有抗反射涂层，我应该也会贴膜的。</p>
      <p>这次在实体店试看的时候，我发现iPhone 17和iPhone 17 Pro的正面完全一样，事实上也的确完全一样，都是120hz的屏幕，都是极窄边边框，甚至都支持全天熄屏显示。考虑到我对iOS的高刷很敏感，如果iPhone 17不上120hz，我大概率会选择8999的iPhone 17 Pro。</p>
      <p>新手机续航也是非常顶的，我去苹果官网查询了一下，其续航大致相当于iPhone 15 Pro Max的水平，虽然和安卓哪些动辄6000mah电池的手机仍有差距，但是相比我之前电池健康度只有84%的iPhone 15 Pro强了非常多，iPhone 15 Pro如果要出去玩，我基本要做到一天三充</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[3]} alt='图4'/>
        <div className='common-image-description'>图2.2 3部手机的续航对比（苹果官网）</div>
      </div>
      <p>新手机的发热相比iPhone 15 Pro强了不少，后者由于采用钛合金边框，使得iPhone本就不好的散热雪上加霜，用到后期，在刷视频这种轻量级使用的时候，屏幕都后有明显发热。</p>
      <p>当然，iPhone 17相比Pro系列是少一个长焦镜头的，考虑到我上课基本上都是坐后排，但是有时需要拍第一排的内容，所以我也是有一点点担心拍不清楚老师的ppt，但是实际使用发现并不影响，后面给出一张样张吧</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[4]} alt='图5'/>
        <div className='common-image-description'>图2.3 在大学教室最后一排拍摄的ppt</div>
      </div>
      <h3 className='title-bottom-line h3title'>Part3 总结</h3>
      <p>iPhone 17的使用体验我并没有太多好写的，一方面是因为我对于手机的要求比较简单，只需要能够刷视频、社交、支付、简单拍照即可，我从来不在手机上做生产力工作，所以拿到iPhone 17并用了一个月后我觉得除了续航显著提升、屏幕变大、少了一颗长焦镜头以外和iPhone 15 Pro并没有太大区别。</p>
      <p>不过该说不说，iPhone 17确实算是库克良心发现，官方5999的起售价，有120hz高刷、256gb起步的存储，以及性能强大的A19处理器，第三方平台叠加各种优惠和国补，到后期价格能到5000左右，这算是近几年性价比最高的iPhone了。而且我个人觉得iPhone 17 Pro的背面为了散热，的确设计的比较丑，远不如iPhone 17的背面好看。</p>
      <p>如果你需要一台不那么贵但是又比较全能没什么阉割的iPhone，我极力推荐iPhone 17标准版。</p>
      <PageInfo leftContents={leftContents} index={1} childrenIndex={1}/>
    </div>
  )
}
export default BlogPageContent1x1;