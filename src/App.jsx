import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  ChevronRight,
  Layers3,
  Mail,
  Play,
  ScanSearch,
  Target,
  Workflow,
} from "lucide-react";

import heroVideo from "./assets/hero-portfolio-bg.mp4";
import heroCollage from "./assets/hero-keyframe-collage.jpg";
import account2025 from "./assets/account-2025.png";
import account2026 from "./assets/account-2026.png";
import ownerProof2025 from "./assets/owner-proof-2025.png";
import materialCollage from "./assets/aigc-material-collage.jpg";

const email = "a15279818089@163.com";

const navItems = [
  { label: "经历", href: "#experience" },
  { label: "项目", href: "#projects" },
  { label: "优势", href: "#advantages" },
  { label: "联系", href: "#contact" },
];

const heroMetrics = [
  { value: "2000W+", label: "近一年全平台消耗" },
  { value: "100W+", label: "个人账户月均消耗" },
  { value: "57.4W+", label: "两段区间转化数" },
  { value: "0-1", label: "AI素材自动化链路" },
];

const experienceStats = [
  { value: "824.75W", label: "2025.08-2026.01 区间消耗" },
  { value: "1000.21W", label: "2026.01-2026.06 区间消耗" },
  { value: "30.98-32.78", label: "平均转化成本区间" },
  { value: "10W+", label: "多条素材当月消耗" },
];

const workExperiences = [
  {
    period: "2025.08 - 2026.06",
    company: "广州禅奇文化传播有限公司",
    role: "信息流广告投放",
    summary:
      "负责巨量引擎、腾讯广告等渠道投放，面向AI姻缘结果报告付费查询、文化数字内容、心理测评与咨询服务搭建稳定转化路径。",
    points: [
      "个人账户月均消耗100W+，近一年全平台消耗2000W+",
      "跟踪点击率、转化成本、跑量生命周期，建立素材复盘机制",
      "独立完成脚本、口播、剪辑和多版本素材延展，每月稳定产出10W+消耗素材",
      "从0搭建AI素材自动化链路：Prompt、生图、视频生成、ComfyUI剪辑、Codex计划填充",
    ],
    metrics: ["2000W+ 消耗", "100W+ 月均", "10W+ 素材"],
  },
  {
    period: "2024.07 - 2025.07",
    company: "长沙巨洋信息科技有限公司",
    role: "电商运营",
    summary:
      "独立运营电商品类，围绕大盘分析、对标产品、素材投放内容和商品承接，协调采购、客服、美工与剪辑推进增长。",
    points: [
      "个人月均稳定转化50W+，ROI稳定在3以上",
      "覆盖美妆、首饰、大健康、书籍、日化等多个品类",
      "熟悉淘宝千牛、抖音巨量、快手金牛等平台投流规则",
      "定期输出运营分析报告与改进意见，推动商品、素材和投放联动优化",
    ],
    metrics: ["50W+ 月转化", "ROI >= 3", "多品类运营"],
  },
];

const projects = [
  {
    title: "长期账户消耗与转化管理",
    type: "巨量引擎 / 账户优化",
    image: account2026,
    result: "2026上半年区间消耗1000.21W，转化数322,859，持续监控成本、转化与生命周期。",
    tags: ["账户结构", "成本控制", "转化增长"],
  },
  {
    title: "2025下半年投放增长复盘",
    type: "腾讯广告 / 巨量投放",
    image: account2025,
    result: "2025.08-2026.01区间消耗824.75W，转化数251,578，沉淀多账户复盘机制。",
    tags: ["数据复盘", "素材归因", "放量策略"],
  },
  {
    title: "负责人账户证据与投放管理",
    type: "后台证据 / 负责人标识",
    image: ownerProof2025,
    result: "围绕投放负责人角色管理账户表现，把后台指标、组织层级与计划消耗纳入统一判断。",
    tags: ["账户负责", "投放管理", "指标追踪"],
  },
  {
    title: "AIGC广告素材矩阵",
    type: "Seedance / Sora / 文案口播",
    image: materialCollage,
    result: "以情绪痛点、反问钩子、权威咨询、家庭关系等方向构建多版本素材测试矩阵。",
    tags: ["AIGC素材", "脚本口播", "批量测试"],
  },
];

const resumeAdvantages = [
  {
    title: "信息流投放全链路",
    copy: "熟悉巨量引擎、腾讯广告等平台，从账户结构、预算节奏、人群策略到转化路径持续优化。",
  },
  {
    title: "素材策划与判断",
    copy: "能独立完成脚本、口播文案、剪辑与多版本延展，并通过点击率、成本和生命周期判断可放量方向。",
  },
  {
    title: "数据复盘与ROI意识",
    copy: "围绕消耗、展示、点击、转化和成本输出复盘结论，把素材归因和投放动作连接起来。",
  },
  {
    title: "AI工具与自动化生产",
    copy: "具备Prompt、生图、视频生成、ComfyUI剪辑和Codex内容填充经验，能搭建批量素材生产链路。",
  },
];

const advantages = [
  {
    icon: Target,
    title: "投放策略与账户拆解",
    copy: "熟悉巨量引擎、腾讯广告、阿里万相台等平台，能围绕人群、成本、预算与转化路径拆账户结构。",
  },
  {
    icon: ScanSearch,
    title: "素材判断与创意迭代",
    copy: "从点击率、转化成本、跑量生命周期定位问题，反向迭代钩子、画面、话术和承接逻辑。",
  },
  {
    icon: Workflow,
    title: "Agent自动化投放链路",
    copy: "搭建从Prompt、image2生图、视频生成、ComfyUI剪辑到Codex素材填充的生产闭环。",
  },
  {
    icon: BrainCircuit,
    title: "AIGC内容生产能力",
    copy: "可独立完成脚本、口播文案、短视频剪辑与多版本延展，把素材供给从单点制作变成矩阵生产。",
  },
  {
    icon: BarChart3,
    title: "数据复盘与ROI意识",
    copy: "围绕消耗、点击、转化、成本、展示与生命周期建立复盘机制，持续降低整体投放成本。",
  },
  {
    icon: Layers3,
    title: "电商运营和品类理解",
    copy: "具备电商运营经验，覆盖美妆、首饰、大健康、书籍、日化等品类，理解从商品到素材的完整链条。",
  },
];

const automationSteps = [
  "用户洞察",
  "LLM Prompt",
  "image2 生图",
  "视频生成",
  "ComfyUI 剪辑",
  "Codex 填充",
  "投放复盘",
];

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="返回首页">
          <span className="brand-mark">LJ</span>
          <span>罗俊</span>
        </a>

        <nav className="nav" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="contact-button" href={`mailto:${email}`}>
          <Mail size={18} aria-hidden="true" />
          <span>联系我</span>
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <video
            className="hero-media"
            src={heroVideo}
            poster={heroCollage}
            autoPlay
            muted
            loop
            playsInline
            aria-label="由作品集视频版处理而成的首屏背景视频"
          />
          <div className="hero-shade" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="section-kicker">Portfolio / Feed Growth</p>
              <h1 id="hero-title">
                <span className="hero-word">个人</span>
                <span className="hero-word">项目展示</span>
                <span className="hero-subtitle">高级信息流优化师 / 罗俊</span>
              </h1>
              <p>
                用真实素材、账户数据和AI工作流建立投放增长索引：从素材策略、账户结构到复盘归因，持续放大可跑量方向。
              </p>
              <div className="hero-actions">
                <a className="primary-action" href="#projects">
                  <Play size={18} aria-hidden="true" />
                  查看项目
                </a>
                <a className="secondary-action" href={`mailto:${email}`}>
                  <Mail size={18} aria-hidden="true" />
                  邮件联系
                </a>
              </div>
            </div>

            <div className="hero-panel" aria-label="关键数据">
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-head">
            <p className="section-kicker">Experience</p>
            <h2 id="experience-title">个人经历</h2>
          </div>

          <div className="experience-layout">
            <div className="experience-proof" aria-label="工作经历与成果">
              {workExperiences.map((job) => (
                <article className="job-card" key={job.company}>
                  <div className="job-meta">
                    <span>{job.period}</span>
                    <strong>{job.role}</strong>
                  </div>
                  <h3>{job.company}</h3>
                  <p>{job.summary}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="job-metrics" aria-label={`${job.company}成果数据`}>
                    {job.metrics.map((metric) => (
                      <span key={metric}>{metric}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="experience-content">
              <div className="resume-advantage-panel">
                <p className="section-kicker">Resume Advantages</p>
                <h3>个人优势</h3>
                <div className="resume-advantage-list">
                  {resumeAdvantages.map((item) => (
                    <article key={item.title}>
                      <strong>{item.title}</strong>
                      <p>{item.copy}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="info-row">
                <span>公开邮箱</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>

              <div className="experience-stats">
                {experienceStats.map((item) => (
                  <div key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-head wide-head">
            <div>
              <p className="section-kicker">Selected Projects</p>
              <h2 id="projects-title">精选项目</h2>
            </div>
            <p>
              基础版优先展示数据结果强、素材证据完整的项目。后续可以继续补截图、视频、案例页和更细的复盘过程。
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-${index + 1}`} key={project.title}>
                <div className="project-image">
                  <img src={project.image} alt={`${project.title}作品图片`} />
                </div>
                <div className="project-body">
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                  <span>{project.result}</span>
                  <ul>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section automation-section" aria-labelledby="automation-title">
          <div className="section-head wide-head">
            <div>
              <p className="section-kicker">Growth Loop</p>
              <h2 id="automation-title">Agent 自动化链路</h2>
            </div>
            <p>
              AIGC负责批量生成、结构化和自动剪辑，人工负责方向判断、投放筛选与复盘归因。
            </p>
          </div>

          <div className="pipeline" aria-label="自动化链路步骤">
            {automationSteps.map((step, index) => (
              <div className="pipeline-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
                {index < automationSteps.length - 1 && <ChevronRight size={20} aria-hidden="true" />}
              </div>
            ))}
          </div>
        </section>

        <section className="section advantages-section" id="advantages" aria-labelledby="advantages-title">
          <div className="section-head wide-head">
            <div>
              <p className="section-kicker">Advantages</p>
              <h2 id="advantages-title">个人优势</h2>
            </div>
            <p>
              不只做投放执行，更关注账户增长的完整链路：策略、素材、数据、工具和复盘。
            </p>
          </div>

          <div className="advantage-grid">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <article className="advantage-card" key={item.title}>
                  <Icon size={26} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="contact-screen" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner">
            <p className="section-kicker">Contact</p>
            <h2 id="contact-title">一起把素材、账户和增长链路做得更锋利。</h2>
            <p>
              如果你需要一个能同时理解投放、素材、数据复盘和AI自动化生产的人，可以通过邮箱联系我。
            </p>
            <a className="primary-action large-action" href={`mailto:${email}`}>
              <Mail size={20} aria-hidden="true" />
              {email}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
          <footer>
            <span>© {currentYear} 罗俊</span>
            <span>Senior Feed Ads Optimizer</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
