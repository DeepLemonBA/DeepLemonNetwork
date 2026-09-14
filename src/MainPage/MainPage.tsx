import { useEffect, useRef, useState } from 'react'
import './MainPage.scss'
import { useNavigate, useOutletContext } from 'react-router-dom'
import type { LayoutInfoType } from '@/Layout/Layout'  
import LocationOnIcon from '@mui/icons-material/LocationOn';
// import twitterLogo from '@/assets/MainPage/pixiv-logo.png'
// import pixivLogo from '@/assets/MainPage/socialAPPLogo/pixiv-logo.png'


import ChinoFaceExpression1 from '@/assets/MainPage/facesets/Chino2_00373_.webp'
import ChinoFaceExpression2 from '@/assets/MainPage/facesets/Chino2_00375_.webp'
import ChinoFaceExpression3 from '@/assets/MainPage/facesets/Chino2_00377_.webp'
import ChinoFaceExpression4 from '@/assets/MainPage/facesets/Chino2_00378_.webp'
import ChinoFaceExpression5 from '@/assets/MainPage/facesets/Chino2_00379_.webp'
import ChinoFaceExpression6 from '@/assets/MainPage/facesets/Chino2_00380_.webp'
import ChinoFaceExpression7 from '@/assets/MainPage/facesets/Chino2_00381_.webp'
import ChinoFaceExpression8 from '@/assets/MainPage/facesets/Chino2_00382_.webp'
import ChinoFaceExpression9 from '@/assets/MainPage/facesets/Chino2_00383_.webp'
import ChinoFaceExpression10 from '@/assets/MainPage/facesets/Chino2_00384_.webp'
import ChinoFaceExpression11 from '@/assets/MainPage/facesets/Chino2_00385_.webp'
import ChinoFaceExpression12 from '@/assets/MainPage/facesets/Chino2_00386_.webp'
import ChinoFaceExpression13 from '@/assets/MainPage/facesets/Chino2_00387_.webp'
import ChinoFaceExpression14 from '@/assets/MainPage/facesets/Chino2_00388_.webp'

import tripImg1 from '@/assets/MainPage/tripimgsets/img1.webp'
import tripImg2 from '@/assets/MainPage/tripimgsets/img2.webp'
import tripImg3 from '@/assets/MainPage/tripimgsets/img3.webp'
import tripImg4 from '@/assets/MainPage/tripimgsets/img4.webp'
import tripImg5 from '@/assets/MainPage/tripimgsets/img5.webp'
import tripImg6 from '@/assets/MainPage/tripimgsets/img6.webp'
import tripImg7 from '@/assets/MainPage/tripimgsets/img7.webp'
import tripImg8 from '@/assets/MainPage/tripimgsets/img8.webp'

const MainPage = () => {
  const navigate = useNavigate();
  const mainContentWords = useRef<Array<string>>(Array.from(`深柠的个人站\n技术心得\n日常生活\n......`));

  const [ mainContent, setMainContent ] = useState<string>(''); 
  const currentWordIndex = useRef<number>(0);

  const imagesArr1 = useRef([
      ChinoFaceExpression1,ChinoFaceExpression2,ChinoFaceExpression3,ChinoFaceExpression4,
      ChinoFaceExpression5,ChinoFaceExpression6,ChinoFaceExpression7,
    ]);
  const imagesArr2 = useRef([
      ChinoFaceExpression8,ChinoFaceExpression9,ChinoFaceExpression10,ChinoFaceExpression11,
      ChinoFaceExpression12,ChinoFaceExpression13,ChinoFaceExpression14,
    ]
  );
  const imagesArr3 = useRef([
    tripImg1,tripImg2,tripImg3,tripImg4,
    tripImg5,tripImg6,tripImg7,tripImg8
  ])
  const imagesDiscriptionArr3 = useRef([
    '广州市', '香港·九龙', '香港·南港岛', '广州·广州白云站','东京·涩谷','京都·清水寺','华山','西安·钟楼'
  ])

  const imgListElementsArr = useRef<Array<HTMLImageElement>>([]);
  const LayoutInfo: LayoutInfoType = useOutletContext();
  const mainPagePart1 = useRef<HTMLDivElement>(null);
  const mainPagePart2 = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const facesetsForMoreButton = useRef<HTMLButtonElement>(null);
  const tripImageLIFirstInArray2 = useRef<HTMLLIElement>(null);
  const tripImagesContainer = useRef<HTMLUListElement>(null);
  const generateWordTimer = useRef<number>(null);
  const tripImageShowTimer = useRef<number>(null);
  const currentPosOfTripImageContainer = useRef<number>(0);
  //初始化
  useEffect(() => {
    
    //指派事件
    function windowResizeScrollAnimation(){

      //在此处触发动画重置
      scrollAnimationImplement(
        mainPagePart1.current!.offsetHeight,
        3,
        LayoutInfo.LayoutMainBodyRef.current!.scrollTop,
        150,
      );
    }
    function LayoutScrollAnimation(){
      scrollAnimationImplement(
        mainPagePart1.current!.offsetHeight,
        3,
        LayoutInfo.LayoutMainBodyRef.current!.scrollTop,
        150,
      );
    }

    LayoutInfo.LayoutMainBodyRef.current!.addEventListener('scroll',LayoutScrollAnimation);
    window.addEventListener('resize',windowResizeScrollAnimation);
      
    
    //实现首页第一部分文字动效
    function generateWord(){
      let newContent = '';
      for(let i = 0 ; i <= currentWordIndex.current; i++){
        newContent += mainContentWords.current[i];
      }
      if(currentWordIndex.current < mainContentWords.current.length - 1){
        currentWordIndex.current ++;
        generateWordTimer.current = setTimeout(generateWord,120);
      }
      setMainContent(newContent);
    }
    generateWordTimer.current = setTimeout(generateWord, 120);

    //实现MainPagePart3轮播图效果
    tripImagesShowImplement(2,16);
    return () => {
      LayoutInfo.LayoutMainBodyRef.current?.removeEventListener('scroll',LayoutScrollAnimation);
      window.removeEventListener('resize',windowResizeScrollAnimation);
      clearTimeout(generateWordTimer.current!);
      clearTimeout(tripImageShowTimer.current!);
    }
    
  },[])

  //实现MainPagePart2动画效果--开始

  //得到当前的滚动比例
  function scrollAnimationGetResultRatioByLiner(
    startPointRatio:number,
    endPointRatio:number,
    currentPointRatio:number,
  ){
    if(currentPointRatio < startPointRatio) return 0;
    else if(currentPointRatio === startPointRatio)return 0;
    else if(currentPointRatio > endPointRatio) return 1;
    return 1 - (endPointRatio - currentPointRatio) / (endPointRatio - startPointRatio)
  }
  //动画效果的具体实现
  function scrollAnimationImplement(
    windowHeightWithoutMenuBar: number,
    mainPagePart2HeightRatio: number,
    currentScrollTop: number,
    imgWidth: number,
  ){
    if(currentScrollTop - windowHeightWithoutMenuBar < 0 ){
      return;
    }

    //通过绝对滚动距离计算相对滚动距离
    const currentRatio = (currentScrollTop - windowHeightWithoutMenuBar) / (mainPagePart2HeightRatio * windowHeightWithoutMenuBar) * (mainPagePart2HeightRatio / (mainPagePart2HeightRatio - 1));

    const imageNumberInOneLine = 7; //一行有多少图片
    const middleImageIndex = Math.floor(imageNumberInOneLine / 2);
    for(let i = 0; i <= middleImageIndex; i++){
      imgListElementsArr.current[middleImageIndex + i].style.width = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
      imgListElementsArr.current[middleImageIndex + i].style.height = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
      imgListElementsArr.current[middleImageIndex + i + imageNumberInOneLine].style.width = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
      imgListElementsArr.current[middleImageIndex + i + imageNumberInOneLine].style.height = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
      if(i !== 0){
        imgListElementsArr.current[middleImageIndex - i].style.width = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
        imgListElementsArr.current[middleImageIndex - i].style.height = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
        imgListElementsArr.current[middleImageIndex - i + imageNumberInOneLine].style.width = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
        imgListElementsArr.current[middleImageIndex - i + imageNumberInOneLine].style.height = (imgWidth * scrollAnimationGetResultRatioByLiner(0.2 * i, 0.3 + 0.2 * i, currentRatio)) + 'px';
      }
    }
    content.current!.style.transform = `scale(${scrollAnimationGetResultRatioByLiner(0,0.6,currentRatio)})`;
    facesetsForMoreButton.current!.style.transform = `scale(${0.2 + scrollAnimationGetResultRatioByLiner(0.3,0.75,currentRatio)})`
  }
  //实现MainPage2动画效果--结束


  //实现MainPage3轮播图--开始
  function tripImagesShowImplement(speed: number, interval: number){
    async function tripImagesShow(){ 
      //页面切走后组件已卸载，此时 ref 为 null，必须直接结束。
      //否则 setTimeout 里已经排队的那一拍会去读 null 报错（路由懒加载后页面会中途卸载，会真实触发）
      if(!tripImageLIFirstInArray2.current || !tripImagesContainer.current){
        return;
      }
      if(tripImageLIFirstInArray2.current.getBoundingClientRect().x < 0){
        currentPosOfTripImageContainer.current = tripImageLIFirstInArray2.current.getBoundingClientRect().x - speed
        tripImagesContainer.current.style.left = currentPosOfTripImageContainer.current + 'px';
        tripImageShowTimer.current = setTimeout(tripImagesShow ,interval);
      }else{
        currentPosOfTripImageContainer.current -= speed;
        tripImagesContainer.current.style.left = currentPosOfTripImageContainer.current + 'px';
        tripImageShowTimer.current = setTimeout(tripImagesShow ,interval);
      }
    }
    tripImageShowTimer.current = setTimeout(tripImagesShow, interval);
  }

  //实现鼠标悬浮时轮播动画停止
  function handleTripImgMouseOver(){
    clearTimeout(tripImageShowTimer.current!);
  }
  function handleTripImgMouseOut(){
    tripImagesShowImplement(2,16);
  }
  //实现MainPage3轮播图--结束

  function handleClickFacesetsForMoreButton(){
    navigate('/BlogPage/BlogPage2x0');
  }

  function handleClickEnterBlogButton(){
    navigate('/BlogPage');
  }

  return (
    <>
      <div className = 'MainPage-Part1' ref = {mainPagePart1}>
        <div className = 'black-transparent-background'>
          <div className = 'content'>
            {mainContent}<span className='content-end'>
              <span className='content-end-word'>1145141919810</span>
            </span>
          </div>
          <div className='content2'>
            <button className='enter-blog-button' onClick={handleClickEnterBlogButton}>进入博客</button>
            <div className='scroll-sign'>或者，先滑动往下看看？</div>
          </div>
        </div>
      </div>
      
      <div className = 'MainPage-Part2' ref = {mainPagePart2}>
        <div className = 'MainPage-Part2-MainBody'>
          <div className='facesets'>
            <ul className = 'facesets-list-1'>
              {imagesArr1.current.map((item, index)=>{
                return(
                  <li key={index}><img src={item} decoding='async' ref={(el) => { if(el) imgListElementsArr.current[index] = el }}></img></li>
                );
              })}
            </ul>
            <ul className = 'facesets-list-2'>
              {imagesArr2.current.map((item, index)=>{
                return(
                  <li key={index}><img src={item} decoding='async' ref={(el) => { if(el) imgListElementsArr.current[index + 7] = el }}></img></li>
                );
              })}
            </ul>
          </div>
          <div className = 'content' ref = {content}>
            自行设计的表情包<br/>
            基于StableDiffusion
          </div>
          <button className='facesets-for-more-button' onClick={handleClickFacesetsForMoreButton} ref={facesetsForMoreButton}>了解更多</button>
        </div>
      </div>
      <div className = 'MainPage-Part3'>
        <div className='MainPage-Part3-Cover'>
          <div className='images-warpper'>            
            <ul className='images-container' ref = {tripImagesContainer}>
              {imagesArr3.current.map((item,index)=>{
                return (
                <li>
                  <img src={item} alt='旅行照片' loading='lazy' decoding='async' onMouseOver={handleTripImgMouseOver} onMouseOut={handleTripImgMouseOut}></img>
                  <div className='trip-image-info'>
                    <LocationOnIcon className='icon'/><span>{imagesDiscriptionArr3.current[index]}</span>
                  </div>
                </li>)
              })}
              {imagesArr3.current.map((item,index)=>{
                if(index === 0){
                  return (
                    <li ref={tripImageLIFirstInArray2}>
                      <img src={item} alt='旅行照片' loading='lazy' decoding='async' onMouseOver={handleTripImgMouseOver} onMouseOut={handleTripImgMouseOut}></img>
                      <div className='trip-image-info'>
                        <LocationOnIcon className='icon'/><span>{imagesDiscriptionArr3.current[index]}</span>
                      </div>
                    </li>
                  )
                }else{
                  return (
                    <li> 
                      <img src={item} alt='旅行照片' loading='lazy' decoding='async' onMouseOver={handleTripImgMouseOver} onMouseOut={handleTripImgMouseOut}></img>
                        <div className='trip-image-info'>
                        <LocationOnIcon className='icon'/><span>{imagesDiscriptionArr3.current[index]}</span>
                      </div>
                    </li>
                  )
                }
              })}
            </ul>
          </div>
          <div className='content'>
              尝试走遍世界<br/>
              广州、上海、西安、东京<br/>
              ......
            <div className='content-caution'>注意：以上景点暂时没有对应页面，仅供展示</div>
          </div>
        </div>
      </div>
    </>
  )
} 
export default MainPage