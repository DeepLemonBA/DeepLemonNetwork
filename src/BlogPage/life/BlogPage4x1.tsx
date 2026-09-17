import '@/BlogPage/BlogPageContent.scss'
import setContentToLeftNavigationDataHook from "@/hooks/setContentToLeftNavigationData";
import { useRef } from 'react';
import PageInfo from '@/components/PageInfo/PageInfo';
import { leftContents } from '../BlogPage';
/*
  博客页面创建基本流程：
  1.新建博客组件
  2.设置博客路由
  3.设置BlogPage里的leftcontent
*/
const BlogPage4x1 = () => {
  const blogPageContentRef = useRef<HTMLDivElement>(null);
  setContentToLeftNavigationDataHook({index:4, childIndex:1}, blogPageContentRef);
  return(
    <div className = 'blog-page-content' ref = {blogPageContentRef}>
      <h3 className='h3title'>博客咕了10个月以后新生的一些感悟</h3>
      <p>博客基本去年12月份就写好了大部分，但是后面写不动一点也学不动一点，基本上直到上周开始把剩余部分用dsh给写完上线，恢复了一点点状态，这10个月我都是一个Gap的状态：学校的事不管，旷课到一周只上一节课（现在直接不去学校了），也没找实习，甚至有朋友看到我这种状态还心生反感……不过也是没办法的事嘛，毕竟自己并不是那种能一直保持很好状态的卷王。而且我也有听说很多人工作之后撑不住然后回家躺着.......这么想的话似乎也没必要那么着急了。</p>
      <p>现在多少恢复了一些兴趣，但是估计是跑不赢这越来越卷的就业市场的，我自己为了应付考试学的408，以及最开始学前端时学的一些八股已经忘完了，现在去面试的话emmm，感觉八成要挂（可能面试实习生要好一点？），所以也不知道该怎么办了，身边（其实是网上）认识的一些人基本上是准备跳Ai Agent开发了，我对这个方向也有点想法。</p>
      <p>还有不得不吐槽的一点是，太久没写代码了，看自己以前写过的代码，以及dsh给我写的部分代码我都是一脸懵......</p>
      <p>更不得不吐槽的一点是，我自己写的一个博客居然能引来那么多人关注嘛.......不过非常感谢大家的关注和支持！</p>
      <PageInfo leftContents={leftContents} index={4} childrenIndex={1}/>
    </div>

  )

}
export default BlogPage4x1