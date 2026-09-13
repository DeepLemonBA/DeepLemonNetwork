import '@/BlogPage/BlogPageContent.scss'
import '@/BlogPage/BlogPageEnter/Resume/Resume.scss'
import { useEffect, useRef } from 'react'
import type { Dispatch, ReactNode, SetStateAction } from 'react'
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
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined'
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined'
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined'
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined'
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined'
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined'

//头像：暂时留空，后续把图片放到 src/assets 下并在这里写入导入的路径即可
const avatarSrc: string | undefined = undefined

//姓名：如需展示真实姓名，直接改这里
const resumeName = '深柠'
const resumeNameEn = 'DeepLemon'

const targetRoles = ['前端开发', 'AI 应用开发', '软件测试']

type ResumeSkillGroup = {
  icon: ReactNode,
  label: string,
  description: string,
  keywords: string[],
}

type ResumePoint = {
  text: ReactNode,
  children?: ReactNode[],
}

type ResumeProject = {
  name: string,
  role: string,
  stack: string[],
  description: string,
  points: ResumePoint[],
  link?: {
    label: string,
    href: string,
  },
}

const skillGroups: ResumeSkillGroup[] = [
  {
    icon: <CodeOutlinedIcon />,
    label: '前端基础',
    description: '熟练使用 HTML5 / CSS3 / JavaScript(ES6+) / TypeScript 编写页面，能独立完成响应式布局、交互效果与组件拆分；代码结构清晰，注重可读性与可维护性。',
    keywords: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'ES6+', 'SCSS'],
  },
  {
    icon: <WidgetsOutlinedIcon />,
    label: '框架与组件化',
    description: '以 React 19 + TypeScript + Vite 为主要技术栈，熟悉函数组件、Hooks 与自定义 Hook 封装、React Router 路由与按路由懒加载；了解 Ant Design / Ant Design Pro、MUI、Axios、Swiper 的使用。',
    keywords: ['React', 'React Router', 'Ant Design', 'Ant Design Pro', 'MUI', 'Axios', 'Swiper'],
  },
  {
    icon: <BrushOutlinedIcon />,
    label: '样式、主题与交互',
    description: '熟悉 SCSS 嵌套与变量、基于 data-theme 与 CSS 变量的明暗双主题切换、@media 移动端适配；手写实现过打字机、滚动驱动动画、无限轮播、拖拽分栏、图片查看器等交互效果。',
    keywords: ['SCSS', 'CSS 变量', '响应式布局', '明暗主题', '动效实现'],
  },
  {
    icon: <RocketLaunchOutlinedIcon />,
    label: '工程化、性能与部署',
    description: '熟悉 Vite 构建与 ESLint 代码规范，做过路由懒加载、图片 WebP 压缩与懒加载等首屏性能优化；了解 Node.js + Express 接口开发与 MySQL 数据库设计，能独立完成 Nginx 反向代理、PM2 进程守护并上线生产环境。',
    keywords: ['Vite', 'ESLint', '性能优化', 'Node.js', 'Express', 'MySQL', 'Nginx', 'PM2'],
  },
  {
    icon: <SmartToyOutlinedIcon />,
    label: 'AI 应用与第三方能力',
    description: '能快速阅读文档并接入高德地图、Bilibili 视频、LLM 大模型等常见 API；熟练使用 DeepSeek Harness、Codex、ChatGPT、Gemini 等工具进行 AI 辅助开发（Vibe Coding），具备拆解需求、约束模型产出并做人工 Review 的能力。',
    keywords: ['高德地图 API', 'Bilibili API', 'LLM API', 'Vibe Coding', 'AI 辅助开发'],
  },
  // {
  //   icon: <BugReportOutlinedIcon />,
  //   label: '测试与质量保障',
  //   description: '能编写接口自动化测试脚本，覆盖参数校验、边界值、分页、限流与异常分支；可基于无头 Chrome + CDP 编写端到端用例，用真实点击验证页面交互流程，并保证测试数据可自动清理。',
  //   keywords: ['接口自动化测试', '端到端测试', '边界测试', '异常处理', '限流验证'],
  // },
]

const projects: ResumeProject[] = [
  {
    name: '「深柠网络」个人博客',
    role: '前端开发（个人项目）',
    stack: ['React 19', 'TypeScript', 'Vite', 'SCSS', 'React Router', 'Swiper', 'Axios'],
    description: '面向生产环境的个人技术博客，覆盖首页、分类导航、文章内容页、音乐视频页、简历页与评论区，已部署上线到 VPS。作为主要开发者独立完成全部页面、交互与性能优化。',
    points: [
      {
        text: <><span className='resume-point-label'>动效与交互（不依赖第三方动画库，全部手写实现）：</span></>,
        children: [
          <><span className='resume-point-label'>打字机效果：</span>用 setTimeout 逐字渲染文案，光标采用行内元素保证始终跟随文字末尾，并用 CSS 动画实现闪烁，解决了不同字数下的光标定位错位问题。</>,
          <><span className='resume-point-label'>滚动驱动动画：</span>父容器撑高 + 子元素 position: sticky 固定视口，以窗口高度为基数按比例分配动画进度，保证不同窗口尺寸下的动画表现一致。</>,
          <><span className='resume-point-label'>无限轮播：</span>两组图片首尾相接，第二组移动到第一组起始位置时把位移瞬间归零，实现无缝循环，并支持鼠标悬停暂停。</>,
        ],
      },
      {
        text: <><span className='resume-point-label'>目录联动与自定义 Hook：</span>封装 Hook 统一收集文章 id 与标题层级并生成多级目录，支持点击跳转、滚动高亮与左侧导航同步；文章页只需一行调用，消除了各页面重复的目录解析代码。</>,
      },
      {
        text: <><span className='resume-point-label'>可拖拽分栏：</span>PC 端拖拽分隔条动态调整正文与目录宽度，按窗口宽度约束最小宽度并监听 resize，小屏下自动回落为单栏布局。</>,
      },
      {
        text: <><span className='resume-point-label'>响应式与主题：</span>基于 @media 断点完成移动端适配；通过 documentElement 的 data-theme 属性配合 CSS 变量实现全局明暗双主题，颜色统一由变量管理。</>,
      },
      {
        text: <><span className='resume-point-label'>图片查看器与图片优化：</span>整组图片支持放大预览、上一张 / 下一张与下载；构建阶段将图片转为 WebP，并封装 LazyImage 组件做图片懒加载。</>,
      },
      {
        text: <><span className='resume-point-label'>首屏性能优化：</span>路由级懒加载 + 图片 WebP 压缩与懒加载，减少首屏需要下载的代码与图片体积。</>,
      },
    ],
  },
  {
    name: '博客评论系统 & Bilibili 视频中转服务',
    role: '前端 + 后端（个人项目）',
    stack: ['Node.js', 'Express 5', 'MySQL', 'express-rate-limit', 'Axios', 'React 19'],
    description: '为博客配套开发的数据服务与前端交互：包含嵌套评论、点赞、分页查询，以及 Bilibili 视频流的中转转发，解决前端直接调用第三方接口的跨域与稳定性问题。',
    points: [
      {
        text: <><span className='resume-point-label'>表结构设计：</span>comments 表通过 parent_id 自关联实现多层嵌套评论（受移动端 UI 限制固定为 5 层），并建立 (article_id, parent_id, is_deleted, is_public, created_at) 联合索引优化分页查询。</>,
      },
      {
        text: <><span className='resume-point-label'>接口实现：</span>提供评论列表（分页 + 时间正序 / 倒序 / 点赞数三种排序）、发表评论、点赞与点赞数查询等 RESTful 接口，统一错误 JSON 与参数校验（昵称、内容长度、违规词、链接检测）。</>,
      },
      {
        text: <><span className='resume-point-label'>点赞去重：</span>新增点赞记录表，以 (comment_id, voter_key) 唯一键配合外键级联，保证同一访客重复点赞不会重复计数。</>,
      },
      {
        text: <><span className='resume-point-label'>稳定性与限流：</span>按接口分档限流（列表 120 次 / 分钟、发评论 20 次 / 10 分钟、点赞 30 次 / 分钟），请求体限制 64KB；视频中转在客户端断开时主动掐断上游连接，避免连接泄漏拖垮服务。</>,
      },
      {
        text: <><span className='resume-point-label'>前端交互：</span>递归组件渲染嵌套评论，默认只加载 10 条、其余通过“查看更多”或翻页获取，降低接口压力；完善发送中、成功与失败的状态提示与错误文案透传。</>,
      },
      {
        text: <><span className='resume-point-label'>质量保障：</span>编写后端接口自测脚本与无头 Chrome + CDP 端到端脚本，覆盖加载动画、排序、分页、发评论成功 / 失败提示、合规性校验、回复、点赞与嵌套层级，测试数据使用标记位自动清理。</>,
      },
    ],
  },
  {
    name: 'NextMyOrder 团购订单管理后台',
    role: '前端开发（团队开源项目）',
    stack: ['Next.js', 'React', 'TypeScript', 'Ant Design', 'Ant Design Pro', 'tRPC'],
    link: {
      label: 'github.com/250king/NextMyOrder',
      href: 'https://github.com/250king/NextMyOrder',
    },
    description: '面向动漫周边代购 / 团购业务的订单管理后台（Turborepo 多包仓库），本人负责账单（收款）管理模块的前端开发，在团队既有的组件封装与代码规范下完成列表页与批量创建页。',
    points: [
      {
        text: <><span className='resume-point-label'>账单列表页：</span>基于 Ant Design Pro 的 ProTable + PageContainer 搭建收款管理列表，用 ProColumns 配置化定义列，实现金额与汇率折算展示、退款状态标记、枚举字段映射、多列排序与行多选等能力。</>,
      },
      {
        text: <><span className='resume-point-label'>筛选、排序与分页联动：</span>把 ProTable 的查询表单、排序与分页参数映射为后端 tRPC 接口的 filter / sort / page 参数，实现服务端分页与条件查询，并封装用户筛选组件接入表格搜索区。</>,
      },
      {
        text: <><span className='resume-point-label'>团队协作：</span>复用仓库自研的 BaseTable 等公共组件开发页面，遵循统一的 ESLint / Prettier 规范，在多人分支协作流程中完成开发、自测与合并。</>,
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
          <div className='resume-headline'>
            前端开发为主方向，兼具 AI 应用开发与软件测试能力；能独立完成从页面实现、接口开发到 Nginx + PM2 上线部署的完整链路。
          </div>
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
              <span>「深柠网络」个人博客（已上线 VPS，可现场演示）</span>
            </div>
          </div>
        </div>
      </div>

      <section className='resume-section'>
        <h3 className='resume-section-title' ref={skillsRef}><AutoStoriesOutlinedIcon />专业技能</h3>
        <div className='resume-section-body'>
          {skillGroups.map((group) => (
            <div className='resume-skill' key={group.label}>
              <div className='resume-skill-icon'>{group.icon}</div>
              <div className='resume-skill-main'>
                <div className='resume-skill-label'>{group.label}</div>
                <div className='resume-skill-description'>{group.description}</div>
                <div className='resume-keyword-list'>
                  {group.keywords.map((keyword) => (
                    <div className='resume-keyword' key={keyword}>{keyword}</div>
                  ))}
                </div>
              </div>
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
              <div className='resume-keyword-list'>
                {project.stack.map((tech) => (
                  <div className='resume-keyword' key={tech}>{tech}</div>
                ))}
              </div>
              {project.link && (
                <a className='resume-project-link' href={project.link.href} target='_blank' rel='noreferrer'>
                  {project.link.label}
                  <OpenInNewOutlinedIcon />
                </a>
              )}
              <div className='resume-project-description'>{project.description}</div>
              <ul className='resume-point-list'>
                {project.points.map((point, index) => (
                  <li key={index}>
                    {point.text}
                    {point.children && (
                      <ul className='resume-sub-point-list'>
                        {point.children.map((child, childIndex) => (
                          <li key={childIndex}>{child}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className='resume-section'>
        <h3 className='resume-section-title' ref={educationRef}><SchoolOutlinedIcon />教育背景</h3>
        <div className='resume-section-body'>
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
        </div>
      </section>

      <div className='resume-footer'>
        <EmojiEventsOutlinedIcon />
        <span>感谢阅读，期待与你共事。</span>
      </div>

      <PageInfo leftContents={leftContents} index={0} childrenIndex={1} />
    </div>
  )
}

export default Resume
