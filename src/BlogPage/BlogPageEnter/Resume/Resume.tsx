import '@/BlogPage/BlogPageContent.scss'
import '@/BlogPage/BlogPageEnter/Resume/Resume.scss'
import { useEffect, useRef } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageInfo from '@/components/PageInfo/PageInfo'
import type { ContentToLeftNavigationType, NavigationOfContentItemType } from '@/components/ContentShowLayout/ContentShowLayout'
import { leftContents } from '../../BlogPage'

//MUI 图标
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined'
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
import ResumeAvatar from '@/assets/BlogPage/Resume/avatar.jpg'
import { PhoneIphone } from '@mui/icons-material'
const avatarSrc: string | undefined = ResumeAvatar;

//姓名：如需展示真实姓名，直接改这里
const resumeName = '深柠'
const resumeNameEn = 'DeepLemon'

//一句话定位
const headline = '前端为主方向，兼具 AI 应用开发能力，能独立完成页面、接口到 Nginx + PM2 部署上线的完整链路。'

//求职意向：数组第一项为主投岗位
const targetRoles = ['前端开发', '软件测试']

type ResumeSkill = {
  label: string,
  text: string,
}
type ResumePoint = {
  label: string,
  text: string,
}
type ResumeProject = {
  name: string,
  role: string,
  stack: string,
  summary: string,
  points: ResumePoint[],
}

const skills: ResumeSkill[] = [
  {
    label: '前端基础',
    text: 'HTML5 / CSS3 / JavaScript(ES6+) / TypeScript，能独立完成响应式布局、动效还原与组件拆分。',
  },
  {
    label: '框架与组件化',
    text: 'React 19 + TypeScript + Vite，熟悉 Hooks 与自定义 Hook、React Router 路由懒加载；了解 Ant Design Pro、MUI、Axios、Swiper。',
  },
  {
    label: '样式与工程化',
    text: 'SCSS、CSS 变量与明暗主题、@media 移动端适配；Vite + ESLint，路由懒加载与图片 WebP / 懒加载优化首屏，能完成 Nginx + PM2 上线部署。',
  },
  {
    label: '后端、AI 与测试',
    text: '了解 Node.js + Express、MySQL 接口开发；能对接高德 / Bilibili / LLM API，熟练用 DeepSeek Harness / Codex / ChatGPT / Gemini 辅助开发',
  },
]

const projects: ResumeProject[] = [
  {
    name: '「深柠网络」个人博客',
    role: '前端开发（个人项目）',
    stack: 'React 19 · TypeScript · Vite · SCSS · React Router · Swiper',
    summary: '个人技术博客，包含首页动效、文章目录联动、图片查看器与可拖拽分栏，已上线 VPS。',
    points: [
      {
        label: '动效与交互：',
        text: '手写打字机光标跟随、sticky 滚动驱动动画与两组图片首尾相接的无缝轮播，按窗口尺寸做比例适配。',
      },
      {
        label: '目录联动与 Hook：',
        text: '自定义 Hook 收集文章 id 与标题层级生成多级目录，支持点击跳转与滚动高亮，文章页一行调用复用。',
      },
      {
        label: '适配与性能：',
        text: '用 @media 与 CSS 变量完成移动端适配和明暗双主题；路由懒加载 + 图片 WebP 与懒加载优化首屏。',
      },
    ],
  },
  {
    name: '博客评论系统 & Bilibili 视频中转服务',
    role: '前端 + 后端（个人项目）',
    stack: 'Node.js · Express 5 · MySQL · React 19 · express-rate-limit',
    summary: '为博客提供嵌套评论、点赞、分页查询与第三方视频流转发，前端为递归组件渲染加分页加载。',
    points: [
      {
        label: '数据与接口：',
        text: 'comments 表以 parent_id 自关联实现 5 层嵌套评论，联合索引优化分页，提供分页、三种排序与点赞接口。',
      },
      {
        label: '稳定性与限流：',
        text: '使用express-limit进行限流，防止评论区被刷爆',
      },
    ],
  },
]

const Resume = () => {
  const rolesRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLHeadingElement>(null)
  const projectsRef = useRef<HTMLHeadingElement>(null)
  const educationRef = useRef<HTMLHeadingElement>(null)

  const setContentToLeftNavigationData = useOutletContext<Dispatch<SetStateAction<ContentToLeftNavigationType>>>()

  //把简历的分区注册到左侧“本页内容”导航（与文章页目录用法一致）
  useEffect(() => {
    const anchors: Array<[string, HTMLElement | null]> = [
      ['求职意向', rolesRef.current],
      ['专业技能', skillsRef.current],
      ['项目经历', projectsRef.current],
      ['教育背景', educationRef.current],
    ]
    const navigationOfContent: NavigationOfContentItemType[] = anchors
      .filter((anchor): anchor is [string, HTMLElement] => anchor[1] !== null)
      .map(([title, element]) => ({ title, type: 'main', element }))
    setContentToLeftNavigationData({ index: 0, childIndex: 1, navigationOfContent })
  }, [setContentToLeftNavigationData])

  return (
    <div className='blog-page-content resume-page'>
      <div className='resume-header'>
        {/*头像先空着，补图时给 avatarSrc 赋值即可*/}
        <img className='resume-avatar' src={avatarSrc} alt='头像' />
        <div className='resume-header-main'>
          <div className='resume-name-row'>
            <div className='resume-name'>{resumeName}</div>
            <div className='resume-name-en'>{resumeNameEn}</div>
          </div>
          <div className='resume-headline'>{headline}</div>
          <div className='resume-roles' ref={rolesRef}>
            <div className='resume-roles-label'><WorkOutlineOutlinedIcon />求职意向：</div>
            {targetRoles.map((role, index) => (
              <div className={index === 0 ? 'resume-role primary' : 'resume-role'} key={role}>{role}</div>
            ))}
          </div>
          <div className='resume-contact-list'>
            <div className='resume-contact-item'>
              <EmailOutlinedIcon />
              <a href='mailto:deeplemonba@gmail.com'>deeplemonba@gmail.com</a>
            </div>
            <div className='resume-contact-item'>
              <GitHubIcon />
              <a href='https://github.com/DeepLemonBA' target='_blank' rel='noreferrer'>github.com/DeepLemonBA</a>
            </div>
            <div className='resume-contact-item'>
              <LanguageOutlinedIcon />
              <span>「深柠网络」个人博客: <a href='http://wwww.deeplemon.win' target='_blank' rel='noreferrer'>http://www.deeplemon.win</a> </span>
            </div>
            <div className='resume-contact-item'>
              <SchoolOutlinedIcon />
              <span>江南大学·人工智能</span>
            </div>
            <div className='resume-contact-item'>
              <PhoneIphone />
              <span>(已隐藏) </span>
            </div>
          </div>
        </div>
      </div>

      <section className='resume-section'>
        <h3 className='resume-section-title' ref={skillsRef}><AutoStoriesOutlinedIcon />专业技能</h3>
        <div className='resume-skill-list'>
          {skills.map((skill) => (
            <div className='resume-skill-item' key={skill.label}>
              <div className='resume-skill-label'>{skill.label}</div>
              <div className='resume-skill-text'>{skill.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className='resume-section'>
        <h3 className='resume-section-title' ref={projectsRef}><FolderOpenOutlinedIcon />项目经历</h3>
        <div className='resume-section-body'>
          {projects.map((project) => (
            <div className='resume-project' key={project.name}>
              <div className='resume-project-head'>
                <div className='resume-project-name'>{project.name}</div>
                <div className='resume-project-role'>{project.role}</div>
              </div>
              <div className='resume-project-stack'>技术栈：{project.stack}</div>
              <div className='resume-project-summary'>{project.summary}</div>
              <ul className='resume-point-list'>
                {project.points.map((point) => (
                  <li key={point.label}>
                    <span className='resume-point-label'>{point.label}</span>
                    {point.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className='resume-section'>
        <h3 className='resume-section-title' ref={educationRef}><SchoolOutlinedIcon />教育背景</h3>
        <div className='resume-education'>
          <div className='resume-education-head'>
            <div className='resume-school'>江南大学 · 人工智能（本科）</div>
            <div className='resume-education-highlight'>绩点 3.14 / 4.0 · 英语 CET-6</div>
          </div>
          <div className='resume-education-line'>
            <div className='resume-education-key'>主修课程：</div>
            <div>数据结构、计算机网络、计算机组成原理、操作系统、C 语言、Python、数据库设计原理等</div>
          </div>
          <div className='resume-education-line'>
            <div className='resume-education-key'>荣誉奖项：</div>
            <div>蓝桥杯江苏省 C/C++ 组 省级三等奖</div>
          </div>
        </div>
      </section>

      <PageInfo leftContents={leftContents} index={0} childrenIndex={1} />
    </div>
  )
}

export default Resume
