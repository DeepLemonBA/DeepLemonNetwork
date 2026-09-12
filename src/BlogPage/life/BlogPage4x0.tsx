import '@/BlogPage/BlogPageContent.scss'
import LazyImage from '@/components/LazyImage/LazyImage';
import { getThumbnailUrls } from '@/utils/imageSource';
import type { ImageModule } from '@/utils/imageSource';
import { useRef } from 'react';
import setContentToLeftNavigationDataHook from "@/hooks/setContentToLeftNavigationData";
import { Swiper,SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import Amap from '@/components/Amap/Amap';
//@ts-ignore
import 'swiper/css/bundle'
const articleId = '4x0';
const images = import.meta.glob<ImageModule>('@/assets/BlogPage/BlogPage4x0/*.webp', { eager: true });
const imagesUrl = getThumbnailUrls(images);
const BlogPage4x0 = () => {
  const blogPageContentRef = useRef<HTMLDivElement>(null);
  setContentToLeftNavigationDataHook({index:4, childIndex:0},blogPageContentRef);
  return(
    <div className = 'blog-page-content' ref={blogPageContentRef}>
      <h2>无锡市烤肉 & 火锅店 & 寿喜烧推荐 #1</h2>
      <p>写这篇文章的时候，我已经在江南大学上学两年多了。上学期间一大乐趣就是在心情不太好的时候，去寻找各种烤肉或者火锅店铺满足自己。和大部分人不一样，我一般一周吃1-2次火锅或者烤肉，并且绝大部分时候都是一个人去吃，。随着不断地踩坑不断地尝试，我也是对哪些店铺又好吃性价比又高有了一个初步的判断，下面我将根据自己的经验来推荐一些在无锡的一些性价比高且好吃的火锅 & 烤肉店。我不是太会写食评，还请多多包涵</p>
      <h3 className='title-bottom-line h3title'>1.韩舍炭火烤肉(无锡滨湖万象汇店)</h3>
      <p>这家店是在保证肉质还算可以的情况下，性价比比较高的韩式烤肉店，截止到写文章，我大概已经吃了不下20次。这家店主打各种牛肉，当然也有羊肉猪肉和其他小食可选，我以前会在工作日的时候点工作日套餐，一般来说工作日套餐仅需100左右，并且不管是中午晚上均可食用。再往上一档就是150左右的牛横膈膜+牛肋条套餐了。但是现在牛横膈膜+牛肋条套餐来到了120的价位，而根据我这几天的试吃，其牛横膈膜、牛肋条会比基础套餐就有的安格斯后胸肉、雪花牛五花、雪花牛板腱更好吃，而且这个套餐不限制工作日，我非常推荐点这个120+的牛横膈膜+牛肋条套餐！</p>
      <p>他家肉的品质都比较上乘，烤到五六分熟以后入口就有一股牛肉特有的香味，这种香味让我流连忘返，一周内能吃三次！</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[0]} alt='图1'/>
        <div className='common-image-description'>图1.1 两个我比较推荐的套餐</div>
      </div>
      <div className='common-image'>
        <LazyImage src={imagesUrl[1]} alt='图2'/>
        <div className='common-image-description'>图1.2 就餐环境</div>
      </div>
      <div className='common-image'>
        <LazyImage src={imagesUrl[2]} alt='图3'/>
        <div className='common-image-description'>图1.3 美味的牛肋条和横膈膜</div>
      </div>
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
            if((index >= 5 && index <= 7)){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图4'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组1.1 工作日套餐部分图</div>
      </div>
      <p>推荐周一到周四过去吃，周五以及休息日过去吃是有可能要排队的。如果一定要休息日过去吃，要不中午去，要不晚上5点之前到。P.S. 有一次我周五下午6点去，排长队；还有一次下午5点去，在里面吃了一个小时不到外面就开始排队了，等我出来的时候已经大排长龙了，大排长龙如图1.4所示</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[11]} alt='图5'/>
        <div className='common-image-description'>图1.4 吃完以后看到一堆人在排队</div>
      </div>
      <Amap name = '韩舍炭火烤肉(无锡滨湖万象汇店)' description='无锡滨湖万象汇L5层' position={[120.26096,31.541698]}></Amap>
  
      <h3 className='title-bottom-line h3title'>2.京润阁老北京涮羊肉（湖滨商业街店）</h3>
      <p>作为一个在北京呆了8年多的人，我其实是不屑于在北京以外的地方吃北京涮羊肉的，但是这家在无锡开了十年以上的“京润阁老北京涮羊肉”的味道超过了我的想象，我已经在这家店吃了七八次了。芝麻酱和羊肉的味道非常正，用的也是铜锅。大概价格是70块钱一斤普通羊肉，15一个清汤锅底，5块一位自助蘸料费用，我一般会再加个土豆、羊肉丸或者方便面，最后大概100左右就能吃的很饱了，有一次点多了吃了110+，吃到我消化不良了（笑）。</p>
      <p>羊肉蘸上芝麻酱的味道让我瞬间回到了北京，把羊肉放到滚烫的清汤里涮个十来秒，一口一个羊肉片，简直不要太妙！</p>
      <p>这家店附近还有两家涮羊肉店，一家是跟他相邻的柒爷自助·老北京涮羊肉，另一家是脸盆涮羊肉但是我没有试过，那两家都是自助，如果京润老北京涮羊肉没位置了可以看看那两家。</p>
      <p>图2.1是我25年12月份去吃时拍的，图2.2是我25年上半年去吃时拍的。</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[3]} alt='图6'/>
        <div className='common-image-description'>图2.1 京润阁老北京涮羊肉店铺内景</div>
      </div>
      <div className='common-image'>
        <LazyImage src={imagesUrl[4]} alt='图7'/>
        <div className='common-image-description'>图2.2 京润阁老北京涮羊肉店铺外桌</div>
      </div>
      <Amap name = '京润阁老北京涮羊肉' position={[120.281697,31.536219]}></Amap>
      <h3 className='title-bottom-line h3title'>3.大渝火锅</h3>
      <p>大渝火锅算是连锁店了，我个人认为其吊龙的肉质是非常不错的，并且服务到位，还有自助甜点，至于他家主打的特色毛肚我没怎么吃过。总体来讲大渝火锅价格偏高，在使用学生68折优惠的情况下，我一个人花160块点四盘肉、一份腰花或者猪脑、一盘土豆、一份扯面也就将将八分饱。因此我本身不是特别想推荐这家，但是我身边朋友都反映这家不错，而且这家除了价格比较高以外没有任何其他毛病，况且我上边说的160是一个人吃的情况下，如果是多人聚餐，对大部分人来说人均90-100左右就能吃的很爽了。</p>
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
            if((index >= 8 && index <= 10)){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图8'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组3.1 大渝火锅</div>
      </div>
      <p>由于大渝火锅在全国各地都有分店，因此这里不再贴出具体位置，大家只需要在地图软件上搜一搜大渝火锅，看看你们当地有没有即可，如果没有的话，海底捞、巴奴等可能都是不错的平替。</p>
      <h3 className='title-bottom-line h3title'>4.一绪寿喜烧，樱煦寿喜烧，李式·李好牛寿喜烧等</h3>
      <p>这么多店铺放在一起推荐，是因为这些店铺虽然打着不同的名字，但是出品模式惊奇地一致。这些店铺只要换成统一的名字，说自己是寿喜烧连锁店也完全没有问题。这些店铺的特点是：1️⃣有3-4种不同的自助档次；2️⃣虽然是寿喜烧店铺，但是除了经典的寿喜烧锅底还有至少7种其他锅底可以选；3️⃣牛羊猪肉都是点单形式的自助，素菜和饮料是在自助吧台自取；4️⃣自助可选的饮料很名贵。</p>
      <p>关于第4️⃣点我想多说几句，就是，我在「李式·李好牛寿喜烧」就餐时，一口气喝过三瓶evian矿泉水，而这种矿泉水我平时看都不会看一眼（事实证明evian矿泉水和普通的矿泉水没任何差距）。而且所有的寿喜烧店铺都有星巴克咖啡等在普通超市卖10元+的饮料可供自助选择。</p>
      <p>这些寿喜烧店铺的话，肉质都不是特别好，但是个人觉得也尚可，如果赶上工作日套餐或者搞个最便宜的单人自助，90-120来一顿寿喜烧，或者是换成其他锅底（比如麻辣、牛肉汤锅底）美美吃一顿火锅，完事再来点冰淇凌和平时舍不得买的名贵饮料，我觉得还是非常不错的，而且如果当成吃火锅来说的话，会比很多连锁火锅店（比如上文段中的大渝火锅）便宜，当然至于200左右的所谓的和牛自助，我觉得还是算了。</p>
      <p>暂时只找到「李式·李好牛寿喜烧」的图，其他寿喜烧的图历史太久远，不好找了。</p>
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
            if((index >= 12 && index <= 14)){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图9'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组4.1 李好牛寿喜烧自助</div>
      </div>
      <p>我罗列一下在无锡我接触到的「寿喜烧」店铺吧，这类「寿喜烧」店铺均满足我上面说的特点，并且据我所知在长三角这类「寿喜烧」店铺非常多</p>
      <table>
        <caption>
          无锡「寿喜烧」店铺
          <br/><span style={{fontSize:'0.8rem'}}>注：以下价格均从美团获得。以范围形式标注的价格，最高价格没有时段限制，低于最高价格的，均有时段限制，比如99元-129元，99元的可能会有工作日中午前11点落座的要求，119元可能是工作日内全时段通用，129元则是包括休息日的全时段通用。<b>欲了解详情请利用美团、抖音等平台</b>，此处只做有时效性的信息整理。</span>
        </caption>
        <thead>
          <tr>
            <th scope='col'>店铺名</th>
            <th scope='col'>店铺地点</th>
            <th scope='col'>自助最低价</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope='row'>李式·李好牛寿喜烧自助</th>
            <td>湖滨商业街</td>
            <td>125元</td>
          </tr>
          <tr>
            <th scope='row'>一绪に寿喜烧</th>
            <td>海岸城<br/>苏宁广场</td>
            <td>99元-129元</td>
          </tr>
          <tr>
            <th scope='row'>樱煦和牛寿喜烧</th>
            <td>海岸城</td>
            <td>99元-105元</td>
          </tr>
        </tbody>
      </table>
      <h3 className='title-bottom-line h3title'>5.鲜牛气·贵州彝族烤肉</h3>
      <p>这家店铺在无锡有多家分店，比如芦庄店、雪浪店等，我最常去的是东绛店，从江南大学北门骑车10分钟便可抵达，在我没有发现韩舍之前我一直吃的鲜牛气，有一段时间基本上每周都要吃1-2次，这么狂炫的原因很简单：性价比相对较高，他家一斤吊龙肉79元一斤，肋条99元一斤。肉质还是不错的，最初我是点一斤吊龙、再来一盘五花肉，再来一盘土豆，还有10块钱的炭火和3块钱的调料费。大概120元左右。后面有一个99元的套餐，牛肋条、牛上脑、吊龙各半斤，共一斤半的肉，当然炭火和调料另算，然后我一般还会再加一份土豆，这样大概也是120元左右。我只吃过东绛店，就这家店而言，火力不是特别足，其他基本没啥缺点，烤肉也是足够美味的，一般吃完烤肉我还会去附近的蜜雪冰城搞一杯，属实惬意。</p>
      <Amap name = '鲜牛气·贵州彝族烤肉（东绛店）' position={[120.29776,31.508044]}></Amap>
      <p>这次美食推荐就先到这里啦～你看到这篇文章的时候我大概还没有完全写完这篇文章，后面还会慢慢补充！</p>
    </div>
    
  )
}
export default BlogPage4x0;