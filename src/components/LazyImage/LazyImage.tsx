import '@/components/LazyImage/LazyImage.scss'
import { useEffect, useRef, useState } from 'react';

type LazyImagePropType = {
  src: string;
  alt?: string;
  className?: string;
  /** 设为 false 时立即加载（首屏关键图片用），默认懒加载 */
  lazy?: boolean;
  onClick?: () => void;
  onMouseOver?: (event: React.MouseEvent<HTMLImageElement>) => void;
  onMouseOut?: (event: React.MouseEvent<HTMLImageElement>) => void;
};

/**
 * 懒加载图片：滚动到接近视口时才真正加载，加载完成前显示与页面风格一致的占位背景。
 * 只渲染一个 <img>，不额外包一层容器，因此不会影响现有布局。
 */
const LazyImage = (prop: LazyImagePropType) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const imageRef = useRef<HTMLImageElement>(null);

  //图片可能命中浏览器缓存，此时 onLoad 早于 React 绑定事件，这里补一次判断
  useEffect(() => {
    setIsLoaded(false);
    const imageElement = imageRef.current;
    if (!imageElement) return;
    if (imageElement.complete && imageElement.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [prop.src]);

  return (
    <img
      ref={imageRef}
      src={prop.src}
      alt={prop.alt ?? ''}
      className={[isLoaded ? 'lazy-image-loaded' : 'lazy-image-loading', prop.className].filter(Boolean).join(' ')}
      loading={prop.lazy === false ? 'eager' : 'lazy'}
      decoding='async'
      onLoad={() => setIsLoaded(true)}
      onClick={prop.onClick}
      onMouseOver={prop.onMouseOver}
      onMouseOut={prop.onMouseOut}
    />
  );
};

export default LazyImage;
