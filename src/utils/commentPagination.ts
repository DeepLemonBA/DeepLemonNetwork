/**
 * 评论区分页工具
 */

//省略号在列表中的标记
const PAGE_ELLIPSIS = 'ellipsis';

type PageItem = number | typeof PAGE_ELLIPSIS;

type VisiblePageItem = {
  key: string;
  type: 'page' | 'ellipsis';
  page?: number;
};

/**
 * 计算需要展示的页码：1、2、3、……、n
 * 首尾页固定展示，当前页始终在可视范围内，中间用省略号占位。
 * @param currentPage 当前页
 * @param totalPages 总页数
 * @param maxVisible 最多展示多少个位置（含省略号）
 */
function calculateVisiblePages(currentPage: number, totalPages: number, maxVisible: number): PageItem[] {
  if (totalPages <= 0) return [];
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  //current 表示当前页在窗口中的偏移量
  let start: number;
  let end: number;
  if (currentPage <= 3) {
    //靠近首页：窗口尽量靠左（右侧省略号）
    start = 1;
    end = maxVisible - 2;
  } else if (currentPage >= totalPages - 2) {
    //靠近尾页：窗口尽量靠右（左侧省略号）
    start = totalPages - (maxVisible - 3);
    end = totalPages;
  } else {
    //中间：当前页居中
    const sideCount = Math.floor((maxVisible - 4) / 2);
    start = currentPage - sideCount;
    end = currentPage + sideCount;
  }
  start = Math.max(1, start);
  end = Math.min(totalPages, end);

  const visiblePages = new Set<number>([1, totalPages]);
  for (let page = start; page <= end; page++) {
    visiblePages.add(page);
  }

  const sortedPages = [...visiblePages].sort((a, b) => a - b);
  const result: PageItem[] = [];
  let previousPage = 0;
  for (const page of sortedPages) {
    if (previousPage && page - previousPage > 1) {
      result.push(PAGE_ELLIPSIS);
    }
    result.push(page);
    previousPage = page;
  }
  return result;
}

/**
 * 把页码计算结果转换成 key 稳定的渲染列表
 */
function buildVisiblePageItems(visiblePages: PageItem[]): VisiblePageItem[] {
  let ellipsisIndex = 0;
  return visiblePages.map(page => {
    if (page === PAGE_ELLIPSIS) {
      ellipsisIndex++;
      return { key: `ellipsis-${ellipsisIndex}`, type: 'ellipsis' as const };
    }
    return { key: `page-${page}`, type: 'page' as const, page };
  });
}

export {
  PAGE_ELLIPSIS,
  calculateVisiblePages,
  buildVisiblePageItems,
}
export type {
  PageItem,
  VisiblePageItem,
}
