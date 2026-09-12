import '@/components/CommentArea/CommentInput/CommentInput.scss'
import RefreshIcon from '@mui/icons-material/Refresh';
import SmsFailedIcon from '@mui/icons-material/SmsFailed';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { useEffect, useRef, useState } from 'react';
import { createComment, getApiErrorMessage } from '@/api/apis';
import {
  COMMENT_CONTENT_MAX_LENGTH,
  COMMENT_NAME_MAX_LENGTH,
  validateCommentContent,
  validateCommentName,
} from '@/utils/commentValidators';

type CommentInputPropType = {
  articleId: string,
  parentId: number,
  layer: number;
  //评论创建成功后的回调：通知所在的评论列表重新拉取，并定位到最后一页
  onPosted?: (commentId: number) => void;
}

//输入框状态：正常 / 发送中 / 发送成功 / 发送失败
type CommentInputStatus = 'normal' | 'sending' | 'success' | 'fail';

//成功提示的展示时长
const SUCCESS_MESSAGE_DURATION = 3000;

const CommentInput = (prop: CommentInputPropType) => {
  const [name, setName] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [status, setStatus] = useState<CommentInputStatus>('normal');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const successTimer = useRef<number | null>(null);
  const isMounted = useRef<boolean>(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      if (successTimer.current !== null) {
        window.clearTimeout(successTimer.current);
      }
    };
  }, []);

  //发送失败后用户重新输入，提示自动消失
  function resetStatusWhenTyping() {
    if (status === 'fail') {
      setStatus('normal');
      setErrorMessage('');
    }
  }

  function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
    resetStatusWhenTyping();
  }

  function handleContentChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setContent(event.target.value);
    resetStatusWhenTyping();
  }

  async function handleSubmit() {
    if (status === 'sending') return;

    //1.先做一次前端合规性检查，检查通过后再请求后端
    let safeName: string;
    let safeContent: string;
    try {
      safeName = validateCommentName(name);
      safeContent = validateCommentContent(content);
    } catch (err) {
      setStatus('fail');
      setErrorMessage(err instanceof Error ? err.message : '评论内容不合规');
      return;
    }

    //2.进入发送中状态：按钮置灰、输入框不可更改
    setStatus('sending');
    setErrorMessage('');
    try {
      const createdComment = await createComment({
        articleId: prop.articleId,
        parentId: prop.parentId,
        name: safeName,
        content: safeContent,
      });
      if (!isMounted.current) return;
      //3.发送成功：清空输入框、提示成功，并让所在列表重新拉取评论
      setContent('');
      setStatus('success');
      setErrorMessage('');
      if (successTimer.current !== null) {
        window.clearTimeout(successTimer.current);
      }
      successTimer.current = window.setTimeout(() => {
        if (isMounted.current) {
          setStatus(prevStatus => (prevStatus === 'success' ? 'normal' : prevStatus));
        }
      }, SUCCESS_MESSAGE_DURATION);
      prop.onPosted?.(createdComment?.id);
    } catch (err) {
      if (!isMounted.current) return;
      setStatus('fail');
      setErrorMessage(getApiErrorMessage(err, '评论发送失败，请稍后重试'));
    }
  }

  const isSending = status === 'sending';
  const messageBoxClassName =
    status === 'sending' ? 'comment-sending message-box'
      : status === 'fail' ? 'comment-fail message-box'
        : status === 'success' ? 'comment-success message-box'
          : 'comment-sending message-box';
  //嵌套的回复框额外带 reply 类，保持缩进样式
  const inputClassName = ['comment-input', prop.layer > 1 ? 'reply' : '', status].filter(Boolean).join(' ');

  return (
    <div
      className={inputClassName}
      data-parent-id={prop.parentId}
      data-layer={prop.layer}
      style={prop.layer % 2 == 0 ? { backgroundColor: "var(--grey-color)" } : { backgroundColor: "var(--dark-grey-color)" }}
    >
      <div className='comment-input-funciton'>
        <div className='comment-name-and-submit'>
          <input
            className='comment-name'
            placeholder='请输入昵称'
            value={name}
            maxLength={COMMENT_NAME_MAX_LENGTH}
            disabled={isSending}
            onChange={handleNameChange}
          />
          <Button
            className='comment-submit'
            variant='contained'
            disableElevation
            disabled={isSending}
            onClick={handleSubmit}
            startIcon={isSending ? <CircularProgress size={16} color='inherit' /> : null}
            sx={{
              height: '2rem',
              textTransform: 'none',
              fontSize: '0.95rem',
              padding: '5px 10px',
              margin: '2px 2px',
              minWidth: 'auto',
              borderRadius: '0px 10px 10px 0px',
              backgroundColor: 'var(--primary-color)',
              color: 'var(--button-font-color)',
              '&:hover': { backgroundColor: 'var(--primary-color-hover)' },
            }}
          >
            {isSending ? '正在发送' : '发布评论'}
          </Button>
        </div>
      </div>
      <textarea
        className='comment-textarea'
        placeholder='发布一条友善的评论'
        value={content}
        maxLength={COMMENT_CONTENT_MAX_LENGTH}
        disabled={isSending}
        onChange={handleContentChange}
      />
      <div className='comment-count'>{content.length} / {COMMENT_CONTENT_MAX_LENGTH}</div>
      {status !== 'normal' &&
        <div className={messageBoxClassName}>
          {status === 'sending' && <><RefreshIcon className='icon' />正在发送</>}
          {status === 'fail' && <><SmsFailedIcon className='icon' />发送失败，原因：{errorMessage}</>}
          {status === 'success' && <><CheckCircleOutlineIcon className='icon' />发送成功</>}
        </div>
      }
    </div>
  )
}
export default CommentInput;
