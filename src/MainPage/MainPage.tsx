import { useEffect, useRef, useState } from 'react'
import './MainPage.scss'
import { useOutletContext } from 'react-router-dom'
import type { LayoutInfoType } from '@/Layout/Layout'  

import ChinoFaceExpression1 from '@/assets/MainPage/facesets/Chino2_00373_.png'
import ChinoFaceExpression2 from '@/assets/MainPage/facesets/Chino2_00375_.png'
import ChinoFaceExpression3 from '@/assets/MainPage/facesets/Chino2_00377_.png'
import ChinoFaceExpression4 from '@/assets/MainPage/facesets/Chino2_00378_.png'
import ChinoFaceExpression5 from '@/assets/MainPage/facesets/Chino2_00379_.png'
import ChinoFaceExpression6 from '@/assets/MainPage/facesets/Chino2_00380_.png'
import ChinoFaceExpression7 from '@/assets/MainPage/facesets/Chino2_00381_.png'
import ChinoFaceExpression8 from '@/assets/MainPage/facesets/Chino2_00382_.png'
import ChinoFaceExpression9 from '@/assets/MainPage/facesets/Chino2_00383_.png'
import ChinoFaceExpression10 from '@/assets/MainPage/facesets/Chino2_00384_.png'
import ChinoFaceExpression11 from '@/assets/MainPage/facesets/Chino2_00385_.png'
import ChinoFaceExpression12 from '@/assets/MainPage/facesets/Chino2_00386_.png'
import ChinoFaceExpression13 from '@/assets/MainPage/facesets/Chino2_00387_.png'
import ChinoFaceExpression14 from '@/assets/MainPage/facesets/Chino2_00388_.png'


const MainPage = () => {
  const mainContentWords = useRef<Array<string>>(Array.from(`深柠的个人站\n技术心得\n日常生活\n......`));

  const [ mainContent, setMainContent ] = useState<string>(''); 
  const currentWordIndex = useRef<number>(0);

  const imagesArr1 = useRef(
    [
      ChinoFaceExpression1,ChinoFaceExpression2,ChinoFaceExpression3,ChinoFaceExpression4,
      ChinoFaceExpression5,ChinoFaceExpression6,ChinoFaceExpression7,
    ]);
  const imagesArr2 = useRef(
    [
      ChinoFaceExpression8,ChinoFaceExpression9,ChinoFaceExpression10,ChinoFaceExpression11,
      ChinoFaceExpression12,ChinoFaceExpression13,ChinoFaceExpression14,
    ]
  );

  const imgListElementsArr = useRef<Array<HTMLImageElement>>([]);
  const LayoutInfo: LayoutInfoType = useOutletContext();
  const MainPagePart1 = useRef<HTMLDivElement>(null);
  const MainPagePart2 = useRef<HTMLDivElement>(null);
  const [ windowHeightWithoutMenuBar, setWindowHeightWithoutMenuBar ]  = useState<number>(0);

  useEffect(() => {
    //获得windowHeightWithoutMenuBar,并注册事件
    if(MainPagePart1.current?.offsetHeight){

      console.log(MainPagePart1.current?.offsetHeight);
      setWindowHeightWithoutMenuBar(MainPagePart1.current?.offsetHeight);

      window.addEventListener('resize', () => {
        if(MainPagePart1.current?.offsetHeight){
          console.log(MainPagePart1.current?.offsetHeight);
          setWindowHeightWithoutMenuBar(MainPagePart1.current?.offsetHeight);
          //在此处出发动画重置
        }
      });

    }

    //实现首页第一部分文字动效
    function generateWord(){
      let newContent = '';
      for(let i = 0 ; i <= currentWordIndex.current; i++){
        newContent += mainContentWords.current[i];
      }
      if(currentWordIndex.current < mainContentWords.current.length - 1){
        currentWordIndex.current ++;
        setTimeout(generateWord,120);
      }
      setMainContent(newContent);
    }
    setTimeout(generateWord, 120);
  },[])

  //实现动画效果的一系列函数
  

  function handleClickFacesetsForMoreButton(){
    console.log(LayoutInfo.LayoutMainBodyRef.current?.scrollTop);
  }


  return (
    <>
      <div className = 'MainPage-Part1' ref = {MainPagePart1}>
        <div className = 'black-transparent-background'>
          <div className = 'content'>
            {mainContent}<span className='content-end'>&nbsp;</span>
          </div>
        </div>
      </div>
      
      <div className = 'MainPage-Part2' ref = {MainPagePart2}>
        <div className = 'MainPage-Part2-MainBody'>
          <div className='facesets'>
            <ul className = 'facesets-list-1'>
              {imagesArr1.current.map((item, index)=>{
                return(
                  <li key={index}><img src={item} ref={(el) => { if(el) imgListElementsArr.current[index] = el }}></img></li>
                );
              })}
            </ul>
            <ul className = 'facesets-list-2'>
              {imagesArr2.current.map((item, index)=>{
                return(
                  <li key={index}><img src={item} ref={(el) => { if(el) imgListElementsArr.current[index] = el }}></img></li>
                );
              })}
            </ul>
          </div>
          <div className = 'content'>
            自行设计的表情包<br/>
            基于StableDiffusion
          </div>
          <button className='facesets-for-more-button' onClick={handleClickFacesetsForMoreButton}>了解更多</button>
        </div>
      </div>
    </>
  )
} 
export default MainPage