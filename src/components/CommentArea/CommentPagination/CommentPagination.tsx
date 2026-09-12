import '@/components/CommentArea/CommentPagination/CommentPagination.scss'
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useEffect, useState } from 'react';
import { buildVisiblePageItems, calculateVisiblePages } from '@/utils/commentPagination';

type CommentPaginationPropType = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  //点击“下一页”：到已知最后一页时会重新拉取总数并跳到真正的最后一页
  onNextPage?: () => void;
  //请求中时禁用翻页，避免并发请求
  isLoading?: boolean;
}

//移动端与 PC 端的分界宽度
const MOBILE_BREAKPOINT = 900;
//PC 端最多显示多少个页码位置（含省略号）
const DESKTOP_MAX_PAGE_ITEMS = 9;
//移动端最多显示多少个页码位置（含省略号）
const MOBILE_MAX_PAGE_ITEMS = 5;

/**
 * 监听窗口宽度，判断是否为移动端布局
 */
function useIsMobileLayout(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth <= MOBILE_BREAKPOINT,
  );

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    }
    window.addEventListener('resize', handleResize);
    //初始化时同步一次，避免首屏与实际宽度不一致
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile;
}

const CommentPagination = (prop: CommentPaginationPropType) => {
  const isMobile = useIsMobileLayout();
  const maxPageItems = isMobile ? MOBILE_MAX_PAGE_ITEMS : DESKTOP_MAX_PAGE_ITEMS;

  if (prop.totalPages <= 1) return null;

  const visiblePageItems = buildVisiblePageItems(
    calculateVisiblePages(prop.currentPage, prop.totalPages, maxPageItems),
  );

  return (
    <div className='comment-pagination'>
      <IconButton
        className='page-arrow'
        size='small'
        aria-label='上一页'
        disabled={prop.isLoading || prop.currentPage <= 1}
        onClick={() => prop.onPageChange(prop.currentPage - 1)}
      >
        <ChevronLeftIcon />
        <span className='page-arrow-text left'>上一页</span>
      </IconButton>
      {visiblePageItems.map(item => (
        item.type === 'ellipsis' ?
          <span className='page-ellipsis' key={item.key}>……</span> :
          <Button
            key={item.key}
            className={item.page === prop.currentPage ? 'blog-button page-button active' : 'blog-button page-button'}
            size='small'
            variant='contained'
            disableElevation
            disabled={prop.isLoading}
            aria-label={`第${item.page}页`}
            aria-current={item.page === prop.currentPage ? 'page' : undefined}
            onClick={() => prop.onPageChange(item.page as number)}
            sx={{
              textTransform: 'none',
              minWidth: '2.4rem',
              padding: '2px 6px',
              fontSize: '0.9rem',
            }}
          >
            {item.page}
          </Button>
      ))}
      <IconButton
        className='page-arrow'
        size='small'
        aria-label='下一页'
        disabled={prop.isLoading}
        onClick={() => {
          if (prop.onNextPage) {
            prop.onNextPage();
            return;
          }
          prop.onPageChange(prop.currentPage + 1);
        }}
      >
        <span className='page-arrow-text right'>下一页</span>
        <ChevronRightIcon />
      </IconButton>
    </div>
  )
}
export default CommentPagination;
