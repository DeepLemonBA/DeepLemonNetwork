import '@/BlogPage/BlogPageContent.scss'
import LazyImage from '@/components/LazyImage/LazyImage';
import { getThumbnailUrls } from '@/utils/imageSource';
import type { ImageModule } from '@/utils/imageSource';
import { leftContents } from '../BlogPage';
import PageInfo from '@/components/PageInfo/PageInfo';
import setContentToLeftNavigationDataHook from '@/hooks/setContentToLeftNavigationData';
import { Swiper,SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
//@ts-ignore
import 'swiper/css/bundle'
import BlogNote from '@/components/BlogNote/BlogNote';
import { useRef } from 'react';
const images = import.meta.glob<ImageModule>('@/assets/BlogPage/BlogPage1x0/*.webp', { eager: true });
const imagesUrl = getThumbnailUrls(images);

//博客内容：MacBook Air M4使用体验
const BlogPageContent1x0 = () => {
  const blogPageContentRef = useRef<HTMLDivElement>(null);
  setContentToLeftNavigationDataHook({index:1, childIndex:0},blogPageContentRef);
  return(

    <div className = 'blog-page-content' ref = {blogPageContentRef}>
      <h2>MacBook Air M4使用体验</h2>
      <BlogNote title='阅读前注意'>
        本文章为主观使用体验分享，并非客观评测。
      </BlogNote>
      <h3 className='title-bottom-line h3title'>Part1 购买的想法</h3>
      <p>自23年高考以后我便一直想买一台Mac，然而通过了解，我发现Mac或者说MacBook对于在中国大陆上大学来说并不方便，而且当时Mac的价格并不便宜，印象中8+256的最低配MacBook Air都得7999人民币，哪怕是三方平台也是维持在7000这个价位，如果上16+512基本得奔着五位数去了，性价比是肉眼可见的低，所以当时还是购买了传统的Windows游戏本。</p>
      <p>后来，我记得印象很深的是，搭载M系列处理器的Mac Mini，最基础款只要4499，我印象中大部分人买一台能够办公看视频的电脑也得四五千左右，所以Mac Mini这个定价一改我对苹果电脑“奢侈品”的态度，更不用说在第三方平台叠加教育优惠和店铺优惠价格可能只需要3000出头。与此同时我记得最基础款的MacBook Air好像也下探到了6000，我当时便希望买一台，不过我实在是想不到用什么用，而且8+256或者说16+256的基础配置实在是有点丐，便搁置购买Mac的想法。</p>
      <p>直到2025年，我开始学习前端开发，需要大量写代码，而我看到很多前端coder都使用Mac作为开发工具，这让我“想有一台Mac”的想法变得合理起来，并且最重要的是，在2025年，我发现MacBook Air M2 13英寸 24+512在部分地区叠加国补只要5000出头，MacBook Air M4 13英寸 16+512在部分地区叠加国补只要6000出头，我一想：10000的MacBook Air是奢侈品，6000块钱可以说是白送啊！只可惜当时没有江苏的国补，看着其他地区能用低1000的价格入手，心理很不平衡，瞬间没啥购物欲望了。当时我差点放弃购买计划了。（PS：甚至当时想过去杭州旅游一趟顺带买MacBook，因为当时浙江是有国补的）</p>
      <p>突然，在一天早上，我在小红书发现江苏突然上线了国补，我看了看只有M4款的MacBook有国补，但16+512款的只需要6000出头就能买回家；而M2 24+512款的在江苏不享受国补。我当时也没多想，只想到M4还更加新一点，就直接下单M4 16+512款的13寸MacBook了。那一天正好是双十一前一天，我第一次感受到自己面对一款几千块钱的电子大件可以毫不犹豫出手，因为太激动第一次还买错了，然后退款重买。</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[0]} alt='图1'/>
        <div className='common-image-description'>图1.1 江苏国补时MacBook Air M4的售价</div>
      </div>
      <p>你可能会想问：那Mac Mini呢？其实Mac Mini只是改变了我对苹果电脑的态度，不再认为苹果电脑是高攀不起的奢侈品，但是我着实想不到为什么我需要一台不方便移动的电脑，而且我的确是想着买一台更轻便的电脑到处带着（比如上课和去第三空间改善心情），所以我对Mac Mini更多是觉得“真香，但是这跟我有什么关系？”</p>
      <p>说了这么多废话终于可以进入正文了x</p>
      <h3 className='title-bottom-line h3title'>Part2 使用体验</h3>
      <h4 className='h4title'>2.1 初步感受</h4>
      <p>买回来第一感受就是很轻薄，通过官网查阅参数可知，实机重量是1.24kg，但是我一直以为不到1kg，因为实在是太轻薄了。然后比较意外的是居然还有指纹识别，就在键盘的左上角，这个算是意外之喜。</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[1]} alt='图2'/>
        <div className='common-image-description'>图2.1 新买回来的MacBook Air</div>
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
            if((index >= 2 && index <= 4) || (index >= 14 && index <= 19)){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图3'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组2.2 MacBook Air外观</div>
      </div>
      
      <p><span>做好基础设置以后，我便装了一些基础软件，包括Vscode, Anaconda, Microsoft Office, Adobe Photoshop, Adobe Premiere Pro，当时为了装软件似乎也花了快一天的时间，主要是Adobe的破解不好找。这些软件的Mac安装方法以及对应软件的链接如下:</span><a href='/' className='blog-link in-page'><span>点此进入「如何给你的Mac安装Adobe系列软件和Office」</span></a></p>
      <p>在写这篇文章的时候，我已经高强度使用MacBook Air 1个月了，期间主要用途如下：</p>
      <table>
        <caption>主要用途</caption>
        <tbody>
          <tr><td>写前端代码</td></tr>
          <tr><td>追番</td></tr>
          <tr><td>QQ微信聊天，刷推特</td></tr>
          <tr><td>上课，完成课业</td></tr>
          <tr><td>远程连接游戏本进行ai绘图</td></tr>
          <tr><td>......</td></tr>
        </tbody>
      </table>
      <p>基本上从2025年11月11号，到这个博客发布（大概是12月份），我都在高强度使用MacBook Air，约莫使用了一个月有余，给我印象最深的是其极致轻薄的身形，极致流畅的使用体验和极致恐怖的续航，让我不禁感叹这才是真正的轻薄本。它基本可以代替我以前iPad的使用场景和部分Windows游戏本的使用场景，加上我买了MacBook以后比较缺钱，以至于我已经把iPad交给某知名新兴二手回收平台回收了。接下来我将从几个方面详细聊聊这个笔记本的使用体验。</p>
      <h4 className='h4title'>2.2 性能和配置</h4>
      <p>性能和配置方面是没有什么好说的，M4的处理器性能在处理除了游戏和Ai绘图以外的所有事务都没有性能瓶颈，16+512的配置也不至于出现“吕布骑狗”的尴尬情况，Retina屏幕看起来的确是赏心悦目，这些基础配置我在实际的使用体验中反而是非常无感的存在，不过这份无感恰恰说明了其性能的充裕。对于MacBook的性能分析各路评测已经分析的非常到位了，我这里便不再赘述，只是给出结论：对于轻薄本这一产品来说，MacBook Air的M4芯片是绰绰有余的，哪怕MacBook Air没有风扇，如果你要选购MacBook Air，硬件性能反而是你最不需要担心的。
        <br/>
        <span className='in-page'>说起MacBook Air大胆采用了无风扇设计，我这边使用一个月的结论是，你完全不用担心他的散热，至少在我的应用场景下，我从来没有感受到MacBook Air散热带来的问题，比如性能下降，键盘烫手等，毕竟这玩意标配的电源适配器仅有35w，实际使用时的功率有时只有几瓦，如果你需要极高性能的应用场景，比如极其复杂的视频剪辑，那么请选购他的姐妹产品MacBook Pro或者是其他电脑，MacBook Air并不是为了这样的场景而设计的，你也不应该指望一个极致轻薄的轻薄本能创造出违背物理定律的奇迹。</span>
      </p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[5]} alt='图4'/>
        <div className='common-image-description'>图2.2 我的MacBook Air的基础配置</div>
      </div>
      <h4 className='h4title'>2.3 撰写文档和敲代码</h4>
      <p><span>然后再说说敲代码和写文档吧，MacBook Air的键盘用起来还算可以，个人觉得敲击起来的感受不错。但是我买的是13寸的小屏幕MacBook Air，实话讲，不管是敲代码还是写文档，都需要查阅大量资料，开很多窗口，13寸的屏幕对于这两个场景虽然不算要命，能够达到合格的使用体验，但是确实有点捉襟见肘，不过考虑到我自己还有一个27英寸的2k大屏幕，所以对于我来说这并不是什么要命的缺点———不然我应该买15寸的MacBook Air了。</span>
      <br/>
      <span className='in-page'>
        当然，我们也可以在Mac自带的显示器设置里，将显示方式改为「更多空间」，以获得更多内容的显示:
      </span>
      </p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[6]} alt='图5'/>
        <div className='common-image-description'>图2.3 「更多空间」设置</div>
      </div>
      <p>虽然现在MacOS的生态相比Windows来说还是有差距，但是对于软件开发、基本的办公使用以及影音娱乐来说来说其生态已经比较完善，所以在进行撰写文档和敲代码的时候从来没用过之前的Windows游戏本，而且考虑到MacBook的续航非常的恐怖，带出门离电使用的时候既不需要为了延长续航时间费半天劲把显示模式调整为「集显模式」，也不需要担心上课上到一半电脑突然没电，只得冒着被老师发现以及点名的风险回宿舍充电。</p>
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
            if(index >= 7 && index <= 8){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图6'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组2.2 带到咖啡店用于写博客的MacBook Air</div>
      </div>
      <h4 className='h4title'>2.4 影音娱乐、网络社交</h4>
      <p>这一部分，硬说的话，其实没什么好说的。应该说，这年头，几乎所有的面向大众售卖的手机、平板、电脑都可以流畅进行影音娱乐和网络社交。我之所以把这个提出来说，是因为我发现MacBook Air 13英寸是可能可以替代iPad的，我以前会拿着iPad上床追番、刷视频、刷推特、qq聊天、远程桌面等，现在把MacBook Air拿上床干这些事，违和感并不重。如果你拿iPad不怎么玩游戏，那13英寸的MacBook Air是可能可以替代iPad的，并且在打字体验和续航时间上是优于iPad的，毕竟MacBook Air是实体键盘，而且电池也要比iPad大不少。至于远程桌面我在后文会有提到，这里先按下不表。</p>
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
            if(index >= 9 && index <= 11){
              return <SwiperSlide><div className="swiper-element"><LazyImage src={imagesUrl[index]} alt='图7'/></div></SwiperSlide>
            }
          })}
        </Swiper>
        <div className='common-image-description'>图组2.3 用MacBook Air进行影音娱乐</div>
      </div>
      <h4 className='h4title'>2.5 远程桌面</h4>
      <p>这种使用场景对我来说还是挺常见的，不管是上课的时候需要连接电脑临时跑学校布置的深度学习任务，还是想躺在床上，连接床下的Windows笔记本进行Ai绘图，亦或者拿着MacBook在外面，想临时用一下放在家里或者宿舍里的Windows笔记本，我都需要使用远程桌面，通过MacBook操作自己的Windows笔记本电脑。以前这种远程需求是拿iPad代替的，但是11寸的iPad屏幕有一点小，哪怕外接键盘或者是带触摸版的键盘，远程桌面的体验也仍然不如MacBook Air。不过远程桌面的需求几乎只要是一个有键盘的轻薄本都能胜任的很好，至少比iPad好，所以也是什么MacBook Air独有的体验。</p>
      <div className='common-image'>
        <LazyImage src={imagesUrl[12]} alt='图8'/>
        <div className='common-image-description'>图2.4 在床上使用远程桌面，调用Windows上的Comfy UI画图</div>
      </div>
      <h4 className='h4title'>2.6 触摸版与Apple生态</h4>
      <p>在使用MacBook Air之前，我就已经久仰其触摸版的大名，实际使用以后我觉得触摸版的使用体验确实不错。相对于其小13寸小体型来说，其触控板面积可谓是非常硕大，这给MacBook良好的触控板使用体验奠定了基础；使用震动马达模拟的按压感非常逼真，如果不去想这回事，你会真的以为你按下了触控板。在没有在宿舍外接屏幕的时候，我使用MacBook Air的时候从来不带鼠标，使用体验也基本没有什么下降，当然硬要说的话和传统鼠标（Apple自己出的奇葩鼠标除外）使用体验还是有一些差距，尤其是在拖拽一些项目的时候，不过基本可以接受。我也不想每次单独使用MacBook的时候还要再额外带一个鼠标。</p>
      <p>至于Apple生态联动的话，我现在只有MacBook Air和iPhone 17，以及一个AirPods Pro 2，Apple生态给我带来的明显好处有：AirPods的无感连接，AirDrop把手机的照片传给电脑。其他方面的联动就没什么感觉了，比如两个设备的剪切板共享，MacBook上的iPhone镜像等。</p>
      <h3 className='title-bottom-line h3title'>Part3 缺点分享、总结、购买建议</h3>
      <h4 className='h4title'>3.1 缺点分享</h4>
      <p>上面基本说的是MacBook Air的优点，当然这并不是说MacBook Air适合所有人，哪怕MacBook Air已经降价到了5000人民币的价位，似乎在同价位的笔记本里极具竞争力。但是MacOS仍然和Windows有着比较大的区别，你可能需要花比较多的时间去学习和适应；并且5000元的MacBook Air仅有16+256的配置，而我去京东随便找一个Windows轻薄本，5000元左右能给到32+1T的配置，还是16寸的，而15寸的MacBookok Air，16+512的配置，算上国补也是8000左右的价位，也就是说，是即使经过国补和第三方平台的各种降价，MacBook Air的性价比仍然谈不上高，对于真正预算紧张的人请慎重考虑购买MacBook系列产品；小屏幕的MacBook Air，或者说小屏幕的笔电对于办公和敲代码来说，总体体验仍然比不过大屏幕的笔电；而且MacBook为了做到极致轻薄，接口非常的精简，仅有一个3.5mm耳机接口和两个雷劈接口（当然雷劈接口可以当成普通的type-c接口对待），其他笔记本电脑上常见的USB接口、HDMI接口统统没有，也就是说，你购买MacBook Air以后，你大概率还要花几十到一百多买一个拓展坞————虽然这也并不贵就是了。
      </p>
      <table>
        <caption>MacBook Air的主要缺点</caption>
        <tbody>
          <tr><td>MacOS与常见的Windows的使用习惯区别较大</td></tr>
          <tr><td>算上各种降价性价比仍不算高</td></tr>
          <tr><td>QQ微信聊天，刷推特</td></tr>
          <tr><td>13英寸太小，15英寸太贵</td></tr>
          <tr><td>接口过少</td></tr>
        </tbody>
      </table>
      <h4 className='h4title'>3.2 总结购买建议</h4>
      <p>个人认为如果你能接受MacOS系统以及其兼容性，并且希望有一个极致轻薄极致便捷的笔记本，预算也比较宽裕的话，那么MacBook Air算是当下的不二之选。它可以非常完美地胜任简单的办公、软件开发、轻度的图像视频处理任务。但倘若你的预算特别紧张，亦或者是无法接受MacOS的操作逻辑，那么比起MacBook Air，Windows的轻薄本或许更适合你。</p>
      <p>对于中国大陆大学生的话，如果你并不清楚你需要一台Mac还是Windows，那么你的第一台电脑请务必购买Windows PC，就我身边统计学而言，大学一开始就购买MacBook的最后都会再购买一个Windows PC。我自己也是在有了一台Windows游戏本的前提下，看着MacBook Air价格合适才购入的。</p>
      <PageInfo leftContents={leftContents} index={1} childrenIndex={0}/>
    </div>
  )
}
export default BlogPageContent1x0;
