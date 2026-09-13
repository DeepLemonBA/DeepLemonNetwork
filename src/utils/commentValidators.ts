/**
 * 评论输入合规性检查（与后端 Backend/commentsAPI/commentValidators.js 保持一致）
 * 前端先检查一遍可以即时反馈，后端仍会再校验一次，防止绕过前端直接调用接口。
 */

//评论长度上限
const COMMENT_CONTENT_MAX_LENGTH = 1000;
//昵称长度上限
const COMMENT_NAME_MAX_LENGTH = 20;
//评论嵌套层数上限
const COMMENT_MAX_LAYER = 5;

//常见刷屏/广告关键词
const FORBIDDEN_WORDS = [
  '加微信', '加vx', '加qq', '代刷', '博彩', '赌博', '网赚', '裸聊', '约炮',
  '办证', '发票', '私聊', '点击链接', '免费领取', '日赚', '月入过万',
];

const REPEATED_CHAR_REGEX = /(.)\1{9,}/;
const SINGLE_CHAR_RATIO_LIMIT = 0.7;
const URL_REGEX = /(https?:\/\/|www\.)[^\s]+/i;
const BARE_DOMAIN_REGEX = /[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|cn|net|org|xyz|top|info|vip|cc|io|me|app|site|online|club|shop|icu|buzz|link)(\/|$|\s)/i;

/**
 * 校验昵称
 * @returns 合规的昵称
 * @throws Error 不合规时抛出可直接展示的错误
 */
function validateCommentName(name: string): string {
  if (typeof name !== 'string') {
    throw new Error('昵称不合法');
  }

  const trimmedName = name.trim();
  if(trimmedName.length >= 30){
    throw new Error('昵称长度不能超过30');
  }
  if (!trimmedName) {
    throw new Error('昵称不能为空');
  }
  if (trimmedName.length > COMMENT_NAME_MAX_LENGTH) {
    throw new Error(`昵称不能超过${COMMENT_NAME_MAX_LENGTH}个字符`);
  }
  if (/[\u0000-\u001F\u007F]/.test(trimmedName)) {
    throw new Error('昵称包含非法字符');
  }
  return trimmedName;
}

/**
 * 校验评论内容（长度 + 合规性）
 * @returns 合规的评论内容
 * @throws Error 不合规时抛出可直接展示的错误
 */
function validateCommentContent(content: string): string {
  if (typeof content !== 'string') {
    throw new Error('评论内容不合法');
  }
  const trimmedContent = content.trim();
  if (!trimmedContent) {
    throw new Error('评论内容不能为空');
  }
  if (trimmedContent.length > COMMENT_CONTENT_MAX_LENGTH) {
    throw new Error(`评论内容不能超过${COMMENT_CONTENT_MAX_LENGTH}个字符`);
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(trimmedContent)) {
    throw new Error('评论内容包含非法字符');
  }
  for (const word of FORBIDDEN_WORDS) {
    if (trimmedContent.toLowerCase().includes(word)) {
      throw new Error('评论内容包含违规词汇，请修改后重试');
    }
  }
  if (URL_REGEX.test(trimmedContent) || BARE_DOMAIN_REGEX.test(trimmedContent)) {
    throw new Error('评论内容不能包含链接');
  }
  const contentWithoutSpace = trimmedContent.replace(/\s/g, '');
  if (REPEATED_CHAR_REGEX.test(trimmedContent) && trimmedContent.length > 20) {
    throw new Error('评论内容存在大量重复字符，请修改后重试');
  }
  if (contentWithoutSpace.length >= 30) {
    const charCount = new Map<string, number>();
    for (const char of contentWithoutSpace) {
      charCount.set(char, (charCount.get(char) || 0) + 1);
    }
    let maxCount = 0;
    for (const count of charCount.values()) {
      if (count > maxCount) maxCount = count;
    }
    if (maxCount / contentWithoutSpace.length > SINGLE_CHAR_RATIO_LIMIT) {
      throw new Error('评论内容存在大量重复字符，请修改后重试');
    }
  }
  return trimmedContent;
}

export {
  COMMENT_CONTENT_MAX_LENGTH,
  COMMENT_NAME_MAX_LENGTH,
  COMMENT_MAX_LAYER,
  validateCommentName,
  validateCommentContent,
}
