import { useSearchParams } from 'react-router-dom'
import musicList from '@/BlogPage/musicRecommendation/musicList'
import '@/BlogPage/BlogPageContent.scss'
import '@/BlogPage/musicRecommendation/BlogPageMusic.scss'
import { backendAddress } from '@/api/apis'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import SkipNextIcon from '@mui/icons-material/SkipNext';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import HdrWeakIcon from '@mui/icons-material/HdrWeak';
import HdrStrongIcon from '@mui/icons-material/HdrStrong';
import BlogNote from '@/components/BlogNote/BlogNote'
import setContentToLeftNavigationDataHook from '@/hooks/setContentToLeftNavigationData'
const BlogPageMusic = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const musicIndex = +searchParams.get('childIndex')!;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [lyricData, setLyricData] =  useState<Array<[number, string]>>([]);
  //歌词相关元素
  const lyricLi = useRef<Array<HTMLLIElement | null>>([]);
  const lyricContainer = useRef<HTMLDivElement>(null);

  const [activeLyricLiIndex, setActiveLyricLiIndex] = useState<number>(-1);
  const [isLyricScrollFollowingVideo, setIsLyricScrollFollowingVideo ]= useState<boolean>(true);
  
  function changeLyric(index: number){
    if(isLyricScrollFollowingVideo){
      if(
        lyricLi.current[index]!.offsetTop + lyricLi.current[index]!.offsetHeight / 2 - lyricContainer.current!.offsetHeight / 2 > 0 &&
        lyricContainer.current!.scrollHeight - lyricLi.current[index]!.offsetTop - lyricLi.current[index]!.offsetHeight / 2 > lyricContainer.current!.offsetHeight / 2
      ){
        lyricContainer.current!.scroll({
          top: lyricLi.current[index]!.offsetTop + lyricLi.current[index]!.offsetHeight / 2 - lyricContainer.current!.offsetHeight / 2,
          behavior: 'smooth'
        }); 
      }else if(lyricLi.current[index]!.offsetTop + lyricLi.current[index]!.offsetHeight / 2 - lyricContainer.current!.offsetHeight / 2 <= 0){
        lyricContainer.current!.scroll({
          top: 0,
          behavior: 'smooth'
        }); 
      }else if(lyricContainer.current!.scrollHeight - lyricLi.current[index]!.offsetTop - lyricLi.current[index]!.offsetHeight / 2 <= lyricContainer.current!.offsetHeight / 2){
        lyricContainer.current!.scroll({
          top: lyricContainer.current!.scrollHeight - lyricContainer.current!.offsetHeight / 2,
          behavior: 'smooth'
        }); 
      }
    }
    setActiveLyricLiIndex(index);
  }
  const handleVideoTimeUpdate = (currentTime:number) => {
    let index = 0;
    for(;index < lyricData.length; index++){
      if(currentTime >= +lyricData[index][0])continue;
      if(activeLyricLiIndex !== index - 1){
        console.log(activeLyricLiIndex, index - 1);
        console.log("当前", activeLyricLiIndex, index - 1, currentTime, lyricData[index-1][0]); 
        changeLyric(index - 1);
      }
      return;
    }
    if(activeLyricLiIndex !== index - 1){
      changeLyric(index - 1);
    }
    return;
  }

  function handleEachLyricCLick(index: number){
    videoRef.current!.currentTime = lyricData[index][0];
    videoRef.current!.play();
  }

  function handleSongNavigate(action: 'prev' | 'next'){
    if(action === 'next')navigate(`/BlogPage/BlogPageMusic?index=3&childIndex=${musicIndex + 1}`);
    else if(action === 'prev')navigate(`/BlogPage/BlogPageMusic?index=3&childIndex=${musicIndex - 1}`);
  }
  
  function handleLyricScrollFollowingVideo(){
    if(isLyricScrollFollowingVideo){
      setIsLyricScrollFollowingVideo(false);
    }else{
      setIsLyricScrollFollowingVideo(true);
    }
  }
  setContentToLeftNavigationDataHook({index:3 ,childIndex:musicIndex},null);
  useEffect(() => {
    videoRef.current!.volume = 0.1; 
    if(musicList[musicIndex].lyric){
      let tempLyricData: Array<[number, string]> = []
      musicList[musicIndex].lyric.split('||').forEach((item) => 
        {
          if(item.split('|')[1] === '<br>')return;
          tempLyricData.push([+item.split('|')[0], item.split('|')[1]])
        });
      setLyricData(tempLyricData);
    }else{ 
      setLyricData([]);
    }

  },[musicIndex])

  if(musicIndex !== null){
    
    return(
      <div className = 'blog-page-content'>
        <h2>{musicList[musicIndex].title}</h2>
        <center><h4>中文标题：{musicList[musicIndex].subTitle}</h4></center>
        <video 
          ref={videoRef}
          src={`${backendAddress}/videoplay?bvid=${musicList[musicIndex].bvid}&cid=${musicList[musicIndex].cid}`}
          onTimeUpdate={() => {if(lyricData.length !== 0){handleVideoTimeUpdate(videoRef.current!.currentTime)}}}
          controls
        >
        </video>
        <div className='blog-page-music-funciton'>
          <a 
            className = {musicIndex === 0 ? 'blog-link disable' : 'blog-link'} 
            onClick={() => {if(musicIndex !== 0)handleSongNavigate('prev')}}
          >
            <SkipPreviousIcon/>上一首
          </a>
          <a target="_blank" className = 'blog-link' href={`https://www.bilibili.com/video/${musicList[musicIndex].bvid}`}><OndemandVideoIcon/>点此查看原视频</a>
            {lyricData.length !== 0 && <button className = 'blog-button' onClick={handleLyricScrollFollowingVideo}>
              {isLyricScrollFollowingVideo ? <HdrWeakIcon/> : <HdrStrongIcon/> }
              {isLyricScrollFollowingVideo ? '取消歌词跟随视频' : '开启歌词跟随视频' }
            </button>}

          <a 
            className = {musicIndex === (musicList.length - 1) ? 'blog-link disable' : 'blog-link'} 
            onClick={() => {if(musicIndex !== (musicList.length - 1))handleSongNavigate('next')}}
          >
            下一首<SkipNextIcon/>
          </a>

        </div>
        {lyricData.length !== 0 && <div className='lyric-container' ref = {lyricContainer}> 
          <ul className='lyric-warpper'>
            {lyricData!.map((item, index) => {
              if(!item[1])return;
              if(item[1].includes('<br>')){
                let tempLyrics = item[1].split('<br>');
                return (
                  <li 
                    className={activeLyricLiIndex === index ? 'active' : ''}
                    key = {`LyricLi${index}`}
                    ref = {ele => {lyricLi.current[index] = ele}} 
                    data-time = {item[0]}
                    onClick={() => handleEachLyricCLick(index)}
                  >
                    {tempLyrics[0]}<br/>{tempLyrics[1]}
                  </li>)
              }else{
                return (
                  <li 
                    className={activeLyricLiIndex === index ? 'active' : ''}
                    key = {`LyricLi${index}`}
                    ref = {ele => {lyricLi.current[index] = ele}} 
                    data-time = {item[0]}
                    onClick={() => handleEachLyricCLick(index)}
                    >
                    {item[1]}
                  </li>)
              }})
            } 
          </ul>
        </div>}
        <div className='music-comment'><BlogNote title='关于该曲目'>{musicList[musicIndex].comment}</BlogNote></div>
      </div>
    )
  }else{
    return(
      <div className = 'blog-page-content'>
        <div>Query参数无效，请从左侧菜单栏选择页面</div>
      </div>
    )
  }
}
export default BlogPageMusic
// let res = '';
// Array.from(document.querySelector('.listlyric').children).forEach((item)=>{
//     res += (item.dataset.time + '|' + item.innerHTML + '||');
// })
// console.log(res);