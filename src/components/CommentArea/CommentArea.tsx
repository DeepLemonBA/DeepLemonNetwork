import '@/components/CommentArea/CommentArea.scss'
import { useEffect, useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import CommentInput from './CommentInput/CommentInput'
import CommentContent from './CommentContent/CommentContent';
type CommentAreaPropType = {
  articleId: string,
}

//每页评论数
const COMMENT_PAGE_SIZE = 10;
//排序方式：1 时间正序 2 时间倒序 3 点赞数
const ORDER_OPTIONS = [
  { value: 1, label: '按时间正序' },
  { value: 2, label: '按时间倒序' },
  { value: 3, label: '按点赞数' },
];

const CommentArea = (prop: CommentAreaPropType) => {
  const [orderIndex, setOrderIndex] = useState<number>(1);
  //发布一级评论后 +1，通知评论列表重新拉取并跳到最后一页
  const [reloadToLastPageToken, setReloadToLastPageToken] = useState<number>(0);

  function handleOrderChange(_event: React.SyntheticEvent, newOrderIndex: number) {
    //切换排序时不再重复请求同一个排序
    if (newOrderIndex === orderIndex) return;
    setOrderIndex(newOrderIndex);
  }

  function handleCommentPosted() {
    setReloadToLastPageToken(previous => previous + 1);
  }
  useEffect(() => {
  })

  return (
    <div className='comment_area'>
      <h2>评论区</h2>
      <Tabs
        className='comment-order-tabs'
        value={orderIndex}
        onChange={handleOrderChange}
        variant='scrollable'
        scrollButtons={false}
        allowScrollButtonsMobile
        aria-label='评论排序方式'
        sx={{
          minHeight: '2.6rem',
          '& .MuiTabs-indicator': { backgroundColor: 'var(--primary-color)' },
          '& .MuiTab-root': {
            minHeight: '2.6rem',
            padding: '2px 14px',
            fontSize: '0.95rem',
            color: 'var(--main-font-color)',
          },
          '& .Mui-selected': { color: 'var(--primary-color)' },
        }}
      >
        {ORDER_OPTIONS.map(option => (
          <Tab key={option.value} value={option.value} label={option.label} />
        ))}
      </Tabs>
      <CommentInput
        articleId={prop.articleId}
        parentId={-1}
        layer={1}
        onPosted={handleCommentPosted}
      />
      <CommentContent
        articleId={prop.articleId}
        parentId={-1}
        orderIndex={orderIndex}
        pageSize={COMMENT_PAGE_SIZE}
        reloadToLastPageToken={reloadToLastPageToken}
      />
    </div>
  )
}
export default CommentArea
