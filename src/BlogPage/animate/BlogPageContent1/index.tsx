import '@/BlogPage/BlogPageContent.scss'
import DownloadIcon from '@mui/icons-material/Download';
import ImageShower from '@/components/ImageShower/ImageShower';
import { useState } from 'react';
const images = import.meta.glob('@/assets/MainPage/facesets/*.png');
const imagesUrl = Object.values(images).map((item) => item.name)
const BlogPageContent1 = () => {
  // console.log(imagesUrl)；
  const [ isImageShow, setIsImageShow ] = useState<boolean>(false);
  const [ imageShowSrcIndex, setImageShowSrcIndex ] = useState<number>(-1);
  function handleImgClick(srcIndex: number){
    setIsImageShow(true);
    setImageShowSrcIndex(srcIndex);
  }

  return (
    <div className = 'blog-page-content'>
      <h1>基于Stable Diffusion创作的香风智乃表情包</h1>
      <p>自己使用Stable Diffusion绘制了香风智乃的表情包，效果如下，感觉还不错，使用的各类模型和软件具体如下：</p>
        <ul className = "blog-page-content-list">
          <li>平台: ComfyUI<a className = 'blog-link' href='https://www.comfy.org/zh-cn/'><DownloadIcon className = 'download-icon' />点此下载</a></li>
          <li>用到的checkpoint：WAI-illustrious-SDXL<a className = 'blog-link' href='https://civitai.com/models/827184/wai-illustrious-sdxl'><DownloadIcon className = 'download-icon' />点此下载</a></li>
          <li>用到的lora：Chino Kafuu 香風智乃 PONYXL - (2 OUTFITS) Is the Order a Rabbit? /ご注文はうさぎですか?<a className = 'blog-link' href='https://civitai.com/models/1120499/chino-kafuu-ponyxl-2-outfits-is-the-order-a-rabbit'><DownloadIcon className = 'download-icon' />点此下载</a></li>
          <li>用到的lora：chibi comic style Q版小漫画<a className = 'blog-link' href='https://civitai.com/models/123374/chibi-comic-style-q'><DownloadIcon className = 'download-icon' />点此下载</a></li>
        </ul>
      <p>图片预览如下：</p>

      {/*等大图片展示*/}
      <ul className = "square-pictures-warpper">
        {imagesUrl.map((item, index) => (
          <li key = {index} className='picture-warpper' onClick={() => handleImgClick(index)}><img src = {item}/></li>
        ))}
      </ul>

      {/*note范例*/}
      <div className='note-warpper'>
        <div className='note'>
          <h3>Note:</h3>
          <p>这些表情包随便使用，但是最好注明出处，当然不注明也可以。</p>
        </div>
      </div>
      
      <a className = 'blog-link' href='https://www.pixiv.net/artworks/130506412'>点此进入pixiv链接</a>
      {isImageShow && <ImageShower inputSrcIndex = {imageShowSrcIndex} srcArray = {imagesUrl} imgClose = {() => setIsImageShow(false)}/>}
    </div>
  )
}
export default BlogPageContent1