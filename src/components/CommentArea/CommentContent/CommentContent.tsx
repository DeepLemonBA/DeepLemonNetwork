import '@/components/CommentArea/CommentContent/CommentContent.scss'
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ReplyIcon from '@mui/icons-material/Reply';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import dayjs from 'dayjs'
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getComments,
  likeComment,
  getApiErrorMessage,
  type CommentType,
  type CommentOrderIndex,
} from '@/api/apis';
import { COMMENT_MAX_LAYER } from '@/utils/commentValidators';
import CommentInput from '../CommentInput/CommentInput';
import CommentPagination from '../CommentPagination/CommentPagination';

type CommentListPropType = {
  articleId: string;
  parentId: number;
  //排序方式：1 时间正序 2 时间倒序 3 点赞数
  orderIndex: number;
  //每页评论数
  pageSize: number;
  //父评论给出的评论总数（用于首次渲染时就展示分页）
  totalCommentsCount?: number;
  //把本列表的评论总数同步给父组件（用于父级展示“子评论分页”）
  onCountChange?: (totalCount: number) => void;
  //把自己的“重新拉取并跳到最后一页”能力注册给父列表
  onRegisterReloader?: (reloader: (() => void) | null) => void;
  //由 CommentArea 控制：数值变化时重新拉取评论并跳到最后一页（一级评论发布成功后使用）
  reloadToLastPageToken?: number;
  //列表加载状态变化时通知父组件
  onLoadingChange?: (isLoading: boolean) => void;
}

//子评论展开状态：-1 没有子评论 0 未展开 1 已展开
const CHILDREN_NONE = -1;
const CHILDREN_HIDDEN = 0;
const CHILDREN_SHOWN = 1;

//已点赞记录的本地存储前缀（用于避免重复点赞请求）
const LIKED_STORAGE_PREFIX = 'deeplemonLikedComments:';

/**
 * 读取本地点过赞的评论 id
 */
function readLikedComments(articleId: string): Set<number> {
  try {
    const stored = window.localStorage.getItem(LIKED_STORAGE_PREFIX + articleId);
    if (!stored) return new Set();
    const parsed = JSON.parse(stored);
    return new Set(Array.isArray(parsed) ? parsed.map(Number) : []);
  } catch {
    return new Set();
  }
}

/**
 * 保存本地点过赞的评论 id
 */
function writeLikedComments(articleId: string, likedComments: Set<number>) {
  try {
    window.localStorage.setItem(
      LIKED_STORAGE_PREFIX + articleId,
      JSON.stringify([...likedComments]),
    );
  } catch {
    //本地存储不可用时忽略（例如隐私模式）
  }
}

const CommentContent = (prop: CommentListPropType) => {
  //当前页展示的评论
  const [comments, setComments] = useState<CommentType[]>([]);
  //-1 没有子评论 0 未展开 1 已展开
  const [childrenState, setChildrenState] = useState<number[]>([]);
  //0 收起回复框 1 展开回复框
  const [replyState, setReplyState] = useState<number[]>([]);
  //已点赞的评论（本地记录 + 后端确认）
  const [likedComments, setLikedComments] = useState<Set<number>>(() => readLikedComments(prop.articleId));
  //点赞请求中的评论
  const [likingComments, setLikingComments] = useState<Set<number>>(() => new Set());
  //点赞失败提示：评论 id -> 错误文案
  const [likeErrors, setLikeErrors] = useState<Record<number, string>>({});

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');
  //后端确认的评论总数（第一页会返回准确值）
  const [serverTotalCount, setServerTotalCount] = useState<number | null>(null);

  const isMountedRef = useRef<boolean>(true);
  const requestIdRef = useRef<number>(0);
  //子评论列表注册的“刷新并跳到最后一页”方法：子评论 id -> 方法
  const childReloadersRef = useRef<Map<number, () => void>>(new Map());

  const notifyLoadingChange = prop.onLoadingChange;
  const notifyCountChange = prop.onCountChange;
  //展示的总数：优先用后端返回的准确值，其次是父评论给出的子评论数
  const shownTotalCount = typeof serverTotalCount === 'number'
    ? serverTotalCount
    : (typeof prop.totalCommentsCount === 'number' ? prop.totalCommentsCount : 0);
  const totalPages = shownTotalCount > 0 ? Math.max(1, Math.ceil(shownTotalCount / prop.pageSize)) : 1;
  //当前页的页码需要被夹在有效范围内
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  //把“重新拉取并跳到最后一页”注册给父列表，供回复成功后调用
  useEffect(() => {
    const registerReloader = prop.onRegisterReloader;
    if (!registerReloader) return;
    registerReloader(reloadToLastPage);
    return () => registerReloader(null);
  }, [prop.onRegisterReloader]);

  //把自己的评论总数同步给父组件
  useEffect(() => {
    notifyCountChange?.(shownTotalCount);
  }, [shownTotalCount, notifyCountChange]);

  //文章切换时重新读取本地点赞记录
  useEffect(() => {
    setLikedComments(readLikedComments(prop.articleId));
  }, [prop.articleId]);

  const loadPage = useCallback(async (targetPage: number) => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    setErrorMessage('');
    try {
      const result = await getComments(
        prop.articleId,
        prop.parentId,
        targetPage,
        prop.pageSize,
        prop.orderIndex as CommentOrderIndex,
      );
      if (!isMountedRef.current || requestId !== requestIdRef.current) return;
      //最后一页可能因为评论被删而消失，返回空数据时回到第一页
      if (targetPage > 1 && result.comments.length === 0) {
        loadPage(1);
        return;
      }
      setComments(result.comments);
      setChildrenState(result.comments.map(comment => comment.childCommentsNumber ? CHILDREN_HIDDEN : CHILDREN_NONE));
      setReplyState(result.comments.map(() => 0));
      setCurrentPage(targetPage);
      //第一页会返回准确的总数，据此计算总页数
      if (typeof result.commentsCount === 'number') {
        setServerTotalCount(result.commentsCount);
      }
    } catch (err) {
      if (!isMountedRef.current || requestId !== requestIdRef.current) return;
      setComments([]);
      setErrorMessage(getApiErrorMessage(err, '评论加载失败，请稍后重试'));
    } finally {
      if (isMountedRef.current && requestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, [prop.articleId, prop.parentId, prop.pageSize, prop.orderIndex]);

  //文章 / 父评论 / 排序 / 每页数量 变化时重新加载（查看子评论与发送评论的刷新都走 loadPage）
  useEffect(() => {
    setCurrentPage(1);
    loadPage(1);
  }, [loadPage]);

  //一级评论发布成功后：重新拉取并跳到最后一页
  useEffect(() => {
    if (!prop.reloadToLastPageToken) return;
    reloadToLastPage();
  }, [prop.reloadToLastPageToken]);

  useEffect(() => {
    notifyLoadingChange?.(isLoading);
  }, [isLoading, notifyLoadingChange]);

  /**
   * 点击页码 / 上一页
   */
  function handlePageChange(targetPage: number) {
    if (targetPage === safeCurrentPage || targetPage < 1 || targetPage > totalPages) return;
    setChildrenState([]);
    setReplyState([]);
    setLikeErrors({});
    loadPage(targetPage);
  }

  /**
   * 点击“下一页”：已经到已知的最后一页时，重新拉取一次总数并跳到真正的最后一页
   * 这样即使本地页数因为他人新发评论而滞后，也能继续看到最新评论
   */
  async function handleNextPage() {
    if (safeCurrentPage < totalPages) {
      handlePageChange(safeCurrentPage + 1);
      return;
    }
    await reloadToLastPage();
  }

  /**
   * 评论创建成功后：重新拉取评论并展示最后一页（新评论都在最后一页）
   * 这里需要两次调用评论获取接口：第一次拿第一页（同时拿到总评论数），第二次拿最后一页
   */
  async function reloadToLastPage() {
    setErrorMessage('');
    try {
      const firstPage = await getComments(
        prop.articleId,
        prop.parentId,
        1,
        prop.pageSize,
        prop.orderIndex as CommentOrderIndex,
      );
      const totalCount = typeof firstPage.commentsCount === 'number' && firstPage.commentsCount > 0 ? firstPage.commentsCount : 0;
      const lastPage = totalCount > 0 ? Math.ceil(totalCount / prop.pageSize) : 1;
      await loadPage(lastPage);
    } catch (err) {
      if (!isMountedRef.current) return;
      //刷新失败不影响“发送成功”的提示，这里只提示列表刷新失败
      setErrorMessage(getApiErrorMessage(err, '评论列表刷新失败，请手动翻页查看'));
      setIsLoading(false);
    }
  }

  /**
   * 点击“查看更多评论”/“收起更多评论”
   */
  function toggleChildren(index: number, show: boolean) {
    setChildrenState(previous => {
      const next = [...previous];
      next[index] = show ? CHILDREN_SHOWN : CHILDREN_HIDDEN;
      return next;
    });
    if (show) {
      //展开子评论时收起回复框，避免界面过于拥挤
      setReplyState(previous => {
        const next = [...previous];
        next[index] = 0;
        return next;
      });
    }
  }

  /**
   * 展开 / 收起回复框
   * 展开回复框时同时展开子评论列表，这样发送成功后能立刻看到自己的回复
   */
  function toggleReply(index: number, show: boolean) {
    setReplyState(previous => {
      const next = [...previous];
      next[index] = show ? 1 : 0;
      return next;
    });
    if (show) {
      setChildrenState(previous => {
        const next = [...previous];
        next[index] = CHILDREN_SHOWN;
        return next;
      });
    }
  }

  /**
   * 子评论列表上报评论总数：更新父评论上的子评论数，用于展示子评论分页
   */
  function handleChildCountChange(index: number, childCount: number) {
    setComments(previous => {
      if (previous[index]?.childCommentsNumber === childCount) return previous;
      const next = [...previous];
      next[index] = { ...next[index], childCommentsNumber: childCount };
      return next;
    });
  }

  /**
   * 子评论列表把自己的“跳到最后一页”能力注册给父列表，
   * 这样在回复框里发完回复后，可以只刷新“对应父评论下的评论”。
   */
  function registerChildReloader(commentId: number, reloader: (() => void) | null) {
    if (reloader) {
      childReloadersRef.current.set(commentId, reloader);
    } else {
      childReloadersRef.current.delete(commentId);
    }
  }

  /**
   * 回复发送成功：只刷新对应父评论下的评论，并展示最后一页（新回复都在最后一页）
   * 子评论列表已经挂载时直接调用它注册的刷新方法；否则展开子评论列表，由它自行拉取
   */
  function handleReplyPosted(commentId: number) {
    const commentIndex = comments.findIndex(comment => comment.id === commentId);
    if (commentIndex >= 0) {
      setChildrenState(previous => {
        if (previous[commentIndex] === CHILDREN_SHOWN) return previous;
        const next = [...previous];
        next[commentIndex] = CHILDREN_SHOWN;
        return next;
      });
    }
    const reloader = childReloadersRef.current.get(commentId);
    if (reloader) {
      reloader();
    }
  }

  /**
   * 点赞：调用点赞接口，并用后端返回的最新点赞数更新界面
   */
  async function handleLike(commentId: number) {
    if (likedComments.has(commentId) || likingComments.has(commentId)) return;
    setLikingComments(previous => new Set(previous).add(commentId));
    setLikeErrors(previous => {
      if (!(commentId in previous)) return previous;
      const next = { ...previous };
      delete next[commentId];
      return next;
    });
    try {
      const result = await likeComment(commentId);
      if (!isMountedRef.current) return;
      setComments(previous => previous.map(comment => (
        comment.id === commentId ? { ...comment, likes: result.latestLikes } : comment
      )));
      setLikedComments(previous => {
        const next = new Set(previous).add(commentId);
        writeLikedComments(prop.articleId, next);
        return next;
      });
    } catch (err) {
      if (!isMountedRef.current) return;
      setLikeErrors(previous => ({
        ...previous,
        [commentId]: getApiErrorMessage(err, '点赞失败，请稍后重试'),
      }));
    } finally {
      if (isMountedRef.current) {
        setLikingComments(previous => {
          const next = new Set(previous);
          next.delete(commentId);
          return next;
        });
      }
    }
  }

  const showPagination = !isLoading && !errorMessage && totalPages > 1;

  return (
    <>
      {isLoading &&
        <div className='comment-loading'>
          <span className='loading-dot'></span>
          <span className='loading-dot'></span>
          <span className='loading-dot'></span>
          <span className='loading-text'>评论加载中…</span>
        </div>
      }
      {!isLoading && errorMessage &&
        <div className='comment-error'>
          <ReportProblemOutlinedIcon className='icon' />
          {errorMessage}
        </div>
      }
      {!isLoading && !errorMessage && comments.length === 0 &&
        <div className='comment-empty'>还没有评论，快来抢沙发吧～</div>
      }
      {!isLoading && comments.length > 0 &&
        <ul className={prop.parentId == -1 ? "comment-list" : "comment-list reply"}>
          {comments.map((comment, index) => {
            const canReply = comment.commentLayer < COMMENT_MAX_LAYER;
            const isLiked = likedComments.has(comment.id);
            const isLiking = likingComments.has(comment.id);
            return (
              <li key={comment.id} data-comment-id={comment.id} className={comment.commentLayer % 2 == 0 ? "odd-comment" : "even-comment"}>
                <div className='comment-name'>{comment.name}</div>
                <div className='comment-content'>{comment.content}</div>
                <div className='split-line'></div>
                <div className='comment-time-info'>{dayjs(comment.createdAt).format("YYYY-MM-DD HH:mm:ss")}</div>
                <div className='comment-funciton'>
                  {canReply && (
                    replyState[index] == 1 ?
                      <button className='blog-button' title='收起回复框' onClick={() => toggleReply(index, false)}>收起<ReplyIcon /></button> :
                      <button className='blog-button' title='回复评论' onClick={() => toggleReply(index, true)}><ReplyIcon />回复</button>
                  )}
                  <button
                    className={isLiked ? 'blog-button liked-button' : 'blog-button'}
                    disabled={isLiked || isLiking}
                    onClick={() => handleLike(comment.id)}
                    title={isLiked ? '你已点过赞' : '点赞'}
                  >
                    <ThumbUpIcon /> {comment.likes}
                  </button>
                  {childrenState[index] !== CHILDREN_NONE && <>
                    {childrenState[index] === CHILDREN_SHOWN ?
                      <button className='blog-button' title='收起子评论' onClick={() => toggleChildren(index, false)}>收起更多评论</button> :
                      <button className='blog-button' title='查看更多子评论' onClick={() => toggleChildren(index, true)}>查看更多评论</button>
                    }
                  </>}
                </div>
                {likeErrors[comment.id] &&
                  <div className='comment-error'>
                    <ReportProblemOutlinedIcon className='icon' />
                    {likeErrors[comment.id]}
                  </div>
                }
                {replyState[index] == 1 && canReply &&
                  <>
                    <CommentInput
                      articleId={prop.articleId}
                      parentId={comment.id}
                      layer={comment.commentLayer + 1}
                      onPosted={() => handleReplyPosted(comment.id)}
                    />
                    {childrenState[index] === CHILDREN_SHOWN &&
                      <div className='comment-reply-indicator'>
                        <ReplyIcon className='icon' />
                        已显示该评论下的子评论
                      </div>
                    }
                  </>
                }
                {childrenState[index] === CHILDREN_SHOWN &&
                  <CommentContent
                    articleId={prop.articleId}
                    parentId={comment.id}
                    orderIndex={prop.orderIndex}
                    pageSize={prop.pageSize}
                    totalCommentsCount={comment.childCommentsNumber}
                    onCountChange={(totalCount) => handleChildCountChange(index, totalCount)}
                    onRegisterReloader={(reloader) => registerChildReloader(comment.id, reloader)}
                  />
                }
              </li>
            )
          })}
        </ul>
      }
      {showPagination &&
        <CommentPagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onNextPage={handleNextPage}
          isLoading={isLoading}
        />
      }
    </>
  )
}
export default CommentContent;
