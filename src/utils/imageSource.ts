/**
 * 图片展示工具
 *
 * 项目里的图片有两份：
 * - 展示图：.webp（cwebp -q 82 -resize 2048 0 生成），体积约为原图的 1/9，列表和正文都用它
 * - 原图：同名 .png / .jpg，只在「图片查看器」里展示、以及用户点击下载时使用
 *
 * 关键点：原图必须被 import.meta.glob 引用，Vite 打包时才会输出这些文件。
 * 只在运行时把 ".webp" 字符串替换成 ".png" 是拿不到打包后带 hash 的 URL 的，
 * 查看器里的原图会 404。
 *
 * 注意：这里用 { eager: true } 而不是 { eager: true, import: 'default' }——
 * 后者在构建后会得到 /src/... 这样的源路径而不是产物 URL，前者才能拿到 /assets/xxx-HASH.png。
 * glob 的「值」可能是 Module 对象，也可能是字符串，用 resolveBundledUrl 统一取值。
 */

type ImageModule = { default: string };

//顺序：先排序再取名，保证同一目录下的图片顺序稳定
function collectImageUrls(modules: Record<string, ImageModule>): string[] {
  return Object.entries(modules)
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, 'en', { numeric: true }))
    .map(([, module]) => module.default);
}

/**
 * 读取某个目录下的所有展示图（.webp），按文件名排序
 * @param modules import.meta.glob<ImageModule>('@/assets/xxx/*.webp', { eager: true })
 */
function getThumbnailUrls(modules: Record<string, ImageModule>): string[] {
  return collectImageUrls(modules);
}

//所有原图：引用它们是为了让打包工具把这些大图一起输出，供查看器按需展示/下载
const originalImageModules = import.meta.glob<{ default: string }>(
  [
    '@/assets/MainPage/facesets/*.png',
    '@/assets/BlogPage/**/*.png',
    '@/assets/MainPage/*.png',
    '@/assets/MainPage/tripimgsets/*.png',
  ],
  { eager: true },
);

//不同环境下 glob 的「值」形态不同：可能是 Module 对象，也可能直接是 URL 字符串，两种都兼容
function resolveBundledUrl(bundledValue: unknown): string | null {
  if (typeof bundledValue === 'string') return bundledValue;
  if (bundledValue && typeof bundledValue === 'object' && 'default' in bundledValue) {
    const defaultValue = (bundledValue as { default?: unknown }).default;
    if (typeof defaultValue === 'string') return defaultValue;
  }
  return null;
}

//"源文件名" -> 原图打包后的 URL（Chino2_00378_.png -> /assets/Chino2_00378_-HASH.png）
const originalUrlBySourceName = new Map<string, string>();

for (const [modulePath, bundledValue] of Object.entries(originalImageModules)) {
  const sourceName = String(modulePath).split('/').pop();
  const bundledUrl = resolveBundledUrl(bundledValue);
  if (sourceName && bundledUrl) {
    originalUrlBySourceName.set(sourceName, bundledUrl);
  }
}

/**
 * 从展示图 URL 推出原图 URL
 * @param displayUrl 展示图（.webp）的 URL
 * 开发环境形如 /src/assets/x/a.webp；构建后形如 /assets/a-HASH.webp
 * @returns 原图 URL；找不到对应原图时（例如 About 页的 .jpg）原样返回
 */
function getOriginalUrl(displayUrl: string): string {
  const fileName = displayUrl.split('/').pop() || '';
  if (!fileName) return displayUrl;
  //构建后文件名带 hash（a-HASH.webp），所以先按「完整文件名」查，再按「去掉 hash 的源文件名」查
  const sourceName = fileName.replace(/\.webp$/i, '.png');
  const sourceNameWithoutHash = sourceName.replace(/-[A-Za-z0-9_-]{8}(\.[a-z]+)$/i, '$1');
  return originalUrlBySourceName.get(sourceName)
    ?? originalUrlBySourceName.get(sourceNameWithoutHash)
    ?? displayUrl;
}

export {
  getThumbnailUrls,
  getOriginalUrl,
}
export type {
  ImageModule,
}
