import '@/BlogPage/BlogPageContent.scss'
import DownloadIcon from '@mui/icons-material/Download';
import ImageShower from '@/components/ImageShower/ImageShower';
import { useState } from 'react';
import BlogNote from '@/components/BlogNote/BlogNote';
import SameImagesList from '@/components/SameImagesList/SameImagesList';
import setContentToLeftNavigationDataHook from '@/hooks/setContentToLeftNavigationData';
import { getThumbnailUrls } from '@/utils/imageSource';
import type { ImageModule } from '@/utils/imageSource';

//列表用展示图（webp，体积约为原图 1/9）；查看器内部会自动换回原图
const images = import.meta.glob<ImageModule>('@/assets/MainPage/facesets/*.webp', { eager: true });
const imagesUrl = getThumbnailUrls(images);
//博客内容：基于Stable Diffusion创作的香风智乃表情包
const BlogPageContent2x0 = () => {
  setContentToLeftNavigationDataHook({index: 2, childIndex:0},null);

  const [ isImageShow, setIsImageShow ] = useState<boolean>(false);
  const [ imageShowSrcIndex, setImageShowSrcIndex ] = useState<number>(-1);

  function handleImgClick(srcIndex: number){
    setIsImageShow(true);
    setImageShowSrcIndex(srcIndex);
  }

  return (
    <div className = 'blog-page-content'>
      <h2>基于Stable Diffusion创作的香风智乃表情包</h2>
      <p>自己使用Stable Diffusion绘制了香风智乃的表情包，效果如下，感觉还不错，使用的各类模型和软件具体如下：</p>

      <ul className = "blog-page-content-list">
        <li>平台: ComfyUI<a target="_blank" className = 'blog-link' href='https://www.comfy.org/zh-cn/'><DownloadIcon className = 'download-icon' />点此下载</a></li>
        <li>用到的checkpoint：WAI-illustrious-SDXL<a target="_blank" className = 'blog-link' href='https://civitai.com/models/827184/wai-illustrious-sdxl'><DownloadIcon className = 'download-icon' />点此下载</a></li>
        <li>用到的lora：Chino Kafuu 香風智乃 PONYXL - (2 OUTFITS) Is the Order a Rabbit? /ご注文はうさぎですか?<a target="_blank" className = 'blog-link' href='https://civitai.com/models/1120499/chino-kafuu-ponyxl-2-outfits-is-the-order-a-rabbit'><DownloadIcon className = 'download-icon' />点此下载</a></li>
        <li>用到的lora：chibi comic style Q版小漫画<a target="_blank" className = 'blog-link' href='https://civitai.com/models/123374/chibi-comic-style-q'><DownloadIcon className = 'download-icon' />点此下载</a></li>
      </ul>

      <p>图片预览如下：</p>

      <SameImagesList imagesUrl={imagesUrl} onClickOfEachImage={handleImgClick}/>

      <BlogNote title='Note'>这些表情包随便使用，但是最好注明出处，当然不注明也可以。</BlogNote>
      
    
      {/* <table>
        <caption>
          角色色系
        </caption>
        <thead>
          <tr>
            <th scope='col'>角色</th>
            <th scope='col'>色系</th>
            <th scope='col'>备注</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope='row'>香风智乃</th>
            <td>蓝色</td>
            <td>无</td>
          </tr>
          <tr>
            <th scope='row'>保登心爱</th>
            <td>橙色</td>
            <td>无</td>
          </tr>
          <tr>
            <th scope='row'>天天座理世</th>
            <td>紫色</td>
            <td>无</td>
          </tr>
        </tbody>
      </table> */}

      <a target="_blank" className = 'blog-link' href='https://www.pixiv.net/artworks/130506412'>点此进入pixiv链接</a>
      {isImageShow && <ImageShower inputSrcIndex = {imageShowSrcIndex} srcArray = {imagesUrl} imgClose = {() => setIsImageShow(false)}/>}
    </div>
  )
}
export default BlogPageContent2x0