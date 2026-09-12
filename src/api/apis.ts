import axios from "axios";

//后端统一地址
const backendAddress = '/api';
// 获取后端统一实例
const blogBackend = axios.create({
  baseURL: backendAddress,
  timeout: 10000,
});

/**
 * 排序方式：1 时间正序 2 时间倒序 3 点赞数
 */
type CommentOrderIndex = 1 | 2 | 3;

//后端返回的原始评论结构
type RawCommentType = {
  id: number;
  article_id: string;
  parent_id: number | null;
  child_comments_number: number;
  comment_layer: number;
  name: string;
  content: string;
  image_links: string[] | null;
  likes: number;
  created_at: string;
};
type RawCommentsResponseType = {
  commentsCount: number | null;
  data: RawCommentType[];
};

//前端统一使用的评论结构
type CommentType = {
  id: number;
  articleId: string;
  parentId: number | null;
  childCommentsNumber: number;
  commentLayer: number;
  name: string;
  content: string;
  imagesLinks: string[];
  likes: number;
  createdAt: string;
};
type CommentsPageType = {
  commentsCount: number | null;
  comments: CommentType[];
};

/**
 * 把后端字段统一成前端 camelCase 结构
 */
function normalizeComment(rawComment: RawCommentType): CommentType {
  return {
    id: rawComment.id,
    articleId: rawComment.article_id,
    parentId: rawComment.parent_id === null ? -1 : rawComment.parent_id,
    childCommentsNumber: rawComment.child_comments_number,
    commentLayer: rawComment.comment_layer,
    name: rawComment.name,
    content: rawComment.content,
    imagesLinks: Array.isArray(rawComment.image_links) ? rawComment.image_links : [],
    likes: rawComment.likes,
    createdAt: rawComment.created_at,
  };
}

/**
 * 从错误对象里取出可以直接展示给用户的文案
 */
function getApiErrorMessage(error: unknown, fallback: string): string {
  try {
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') return '请求超时，请检查网络后重试';
      let responseData: unknown = error.response?.data;
      //后端有时会用 res.send(JSON字符串) 返回，这里做一次兼容解析
      if (typeof responseData === 'string') {
        const rawText = responseData;
        try {
          responseData = JSON.parse(rawText);
        } catch {
          return rawText.trim() || fallback;
        }
      }
      if (responseData && typeof responseData === 'object') {
        const data = responseData as { error?: unknown; message?: unknown };
        if (typeof data.error === 'string' && data.error) return data.error;
        if (typeof data.message === 'string' && data.message) return data.message;
      }
      if (error.response) return `${fallback}（HTTP ${error.response.status}）`;
      return '无法连接服务器，请稍后重试';
    }
    if (error instanceof Error && error.message) return error.message;
    if (typeof error === 'string' && error) return error;
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * 获取某页评论
 * @param articleId 文章 id
 * @param parentId 父评论 id，-1 表示一级评论
 * @param page 页码，从 1 开始
 * @param pageSize 每页数量
 * @param orderIndex 排序方式
 */
async function getComments(
  articleId: string,
  parentId: number,
  page = 1,
  pageSize = 10,
  orderIndex: CommentOrderIndex = 1,
): Promise<CommentsPageType> {
  const response = await blogBackend.get<RawCommentsResponseType>('/comments/', {
    params: { articleId, parentId, page, pageSize, orderIndex },
  });
  const rawData = response.data;
  return {
    commentsCount: typeof rawData?.commentsCount === 'number' ? rawData.commentsCount : null,
    comments: Array.isArray(rawData?.data) ? rawData.data.map(normalizeComment) : [],
  };
}

/**
 * 新建评论
 */
async function createComment(params: {
  articleId: string;
  parentId: number;
  name: string;
  content: string;
}): Promise<{ id: number }> {
  const response = await blogBackend.post('/comments/', params);
  return response.data?.data;
}

/**
 * 获取评论点赞数
 */
async function getCommentLikes(commentId: number): Promise<number> {
  const response = await blogBackend.get('/comments/likes', { params: { id: commentId } });
  return response.data?.likes;
}

/**
 * 点赞评论
 */
async function likeComment(commentId: number): Promise<{ latestLikes: number; alreadyLiked: boolean }> {
  const response = await blogBackend.put('/comments/likes', null, { params: { id: commentId } });
  return {
    latestLikes: response.data?.latestLikes,
    alreadyLiked: Boolean(response.data?.alreadyLiked),
  };
}

export {
  getComments,
  createComment,
  getCommentLikes,
  likeComment,
  getApiErrorMessage,
  backendAddress,
}
export type {
  CommentType,
  CommentsPageType,
  CommentOrderIndex,
}
