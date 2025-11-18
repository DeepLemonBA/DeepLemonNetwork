import '@/components/ImageShower/ImageShower.scss'
import DownloadIcon from '@mui/icons-material/Download';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useEffect, useRef, useState } from 'react';
type ImageShowerPropType = {
  inputSrcIndex: number,
  srcArray: string[],
  imgClose: () => void;
}
const ImageShower = (prop: ImageShowerPropType) => {
  const imgWarpper = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const imgFunction = useRef<HTMLDivElement>(null);
  const imgShowerInfo = useRef<HTMLDivElement>(null);
  const [ currentSrcIndex, setCurrentSrcIndex ] = useState<number>(prop.inputSrcIndex);
  //实现图片下载
  function handleDownloadImage(){
    fetch(prop.srcArray[currentSrcIndex])
      .then(res => res.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.click();
        URL.revokeObjectURL(url);
      })
  }
  //实现图片上下切换
  function imageChange(action: 'prev' | 'next'){
    if(action === 'prev'){
      //实现无限循环，切换到最后一张
      if(currentSrcIndex === 0){
        setCurrentSrcIndex(prop.srcArray.length - 1)
      }else{
        setCurrentSrcIndex(currentSrcIndex - 1);
      }
    }else if(action === 'next'){
      //实现无限循环，切换到第一张
      if(currentSrcIndex === prop.srcArray.length - 1){
        setCurrentSrcIndex(0)
      }else{
        setCurrentSrcIndex(currentSrcIndex + 1);
      }
    }
  }
  
  useEffect(() => {
    function imgOnload(){
      if(imgWarpper.current!.offsetWidth > imgWarpper.current!.offsetHeight){
        imgWarpper.current!.style.maxHeight = 'auto';
        imgWarpper.current!.style.maxWidth = '80%';
      }else{
        imgWarpper.current!.style.maxHeight = 'calc(80% - 55px)';
        imgWarpper.current!.style.maxWidth = 'auto';
      }
      imgFunction.current!.style.bottom = (-imgFunction.current!.offsetHeight - 15) + 'px';
      imgShowerInfo.current!.style.top = (-imgShowerInfo.current!.offsetHeight - 25) + 'px';
      img.current!.removeEventListener('load', imgOnload);
    }
    img.current!.addEventListener('load', imgOnload);

    if(img.current!.complete){
      console.log("图片已经加载完成");
      imgOnload();
    }
  }, [currentSrcIndex])

  return(
    <div className="image-shower">
      <div className='image-warpper' ref={imgWarpper}> 
        <div className='image-shower-info' ref={imgShowerInfo}><span>第{currentSrcIndex + 1}张，共{prop.srcArray.length}张</span></div>
        <img src={prop.srcArray[currentSrcIndex]} ref={img}>  
        </img>
        <div className='img-funciton' ref = {imgFunction}>
          <div className='img-function-group'>
            <span onClick={() => imageChange('prev')}><ArrowBackIcon className='icon'/></span>
          </div>
          <div className='img-function-group'>
            <span onClick={handleDownloadImage}><DownloadIcon className='icon'/></span>
            <span onClick={prop.imgClose}><CloseIcon className='icon'/></span>
          </div>
          <div className='img-function-group'>
            <span onClick={() => imageChange('next')}><ArrowForwardIcon className='icon'/></span>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ImageShower