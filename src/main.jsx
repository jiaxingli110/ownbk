import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const profile = {
  name: "车佳兴",
  displayName: "jiaxing.che",
  title: ".NET / C# 全栈开发工程师",
  email: "471075887@qq.com",
  github: "https://github.com/jiaxingli110?tab=repositories",
  phone: "15640933821",
  summary:
    "11 年 B/S 与 C/S 系统开发经验，长期从事 .NET相关前后端全栈开发，完成过OTC、HR、采购、仿真平台、自动化流程和企业级工具建设。能独立完成中小型项目，也能带领小团队完成需求对接、任务拆分、交付部署和客户培训。",
};

const experiences = [
  ["2025.03 - 2026.03", "北京易桥凯丰模拟科技有限公司", "C# 开发工程师，负责实时作战态势演示系统、防空反导系统及遗留系统维护。"],
  ["2023.10 - 2024.12", "大连馨鑫科技有限公司", "C# 开发工程师，为企业客户提供技术咨询、需求定制、工具开发与基础架构搭建。"],
  ["2021.06 - 2023.08", "埃森哲信息技术有限公司", "全栈开发工程师，服务内部 BPO、HR、财务业务系统，建设数据分析和自动化解决方案。"],
  ["2019.04 - 2021.06", "英特仿真技术有限公司", "C# 开发工程师，参与仿真平台开发、求解器接入、产品设计和客户现场交付。"],
  ["2015.03 - 2019.02", "埃森哲信息技术有限公司", "全栈开发工程师，解决内部 BPO、HR 与 OTC 业务需求，开发 Web 系统、Dashboard 模块和自动化工具。"],
];

const projects = [
  {
    title: "实时作战态势演示系统",
    type: ".NET 8 / Vue / DM / Dify / Ollama",
    images: [
      "/assets/combat-carousel-1.jpg",
      "/assets/combat-carousel-2.jpg",
      "/assets/combat-carousel-3.jpg",
    ],
    image:
      "linear-gradient(135deg, rgba(222,219,200,.24), rgba(255,255,255,.03)), radial-gradient(circle at 70% 20%, rgba(225,224,204,.24), transparent 30%), #151413",
    desc: "解析作战概念文档并将兵力部署、指挥链、杀伤链等要素可视化到地图，支持实验设计、效能评估和分析报表生成。",
  },
  {
    title: "Procurement Plus",
    type: ".NET 6 / Angular / Ant Design / ECharts / SQL Server / Azure DevOps",
    images: [
      "/assets/procurement-carousel-1.png",
      "/assets/procurement-carousel-2.png",
      "/assets/procurement-carousel-3.png",
    ],
    image:
      "linear-gradient(135deg, rgba(222,219,200,.18), rgba(255,255,255,.03)), repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 68px), #101010",
    desc: "面向采购财务流程的数据管理与统计系统，覆盖账务、发票、物料、任务分配、审核、报表和自动催账通知。",
  },
  {
    title: "Ashi 自动化流程构建",
    type: "C# / Selenium / Quartz / RabbitMQ / Winform",
    images: [
      "/assets/ashi-carousel-1.png",
      "/assets/ashi-carousel-2.png",
    ],
    image:
      "linear-gradient(135deg, rgba(225,224,204,.2), rgba(255,255,255,.02)), radial-gradient(circle at 20% 80%, rgba(222,219,200,.22), transparent 34%), #141312",
    desc: "独立完成自动化流程，从任务生成、RPA 下载、Excel/PDF 处理、邮件附件解析到数据入库和消息提醒。",
  },
  {
    title: "固冲发动机平台项目",
    type: "WPF / Prism / DevExpress / Redis / RabbitMQ",
    images: [
      "/assets/engine-platform-1.jpg",
    ],
    image:
      "linear-gradient(135deg, rgba(255,255,255,.08), rgba(222,219,200,.14)), radial-gradient(circle at 78% 72%, rgba(225,224,204,.22), transparent 32%), #121110",
    desc: "面向航天发动机仿真实验的平台，负责需求分析、模块拆分、实验流程、报告生成、超算对接和现场部署。",
  },
];

const vibeProjects = [
  {
    title: "万年历",
    type: "VIBE CODING / CALENDAR",
    video: "/assets/vibe-calendar.mp4",
    image:
      "linear-gradient(135deg, rgba(200,255,61,.18), rgba(255,255,255,.03)), repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 64px), #11130e",
    desc: "一款万年历应用，可显示节日、当季果蔬、事件通知和日记。",
  },
  {
    title: "实时翻译",
    type: "VIBE CODING / TRANSLATION",
    video: "/assets/vibe-translation.mp4",
    image:
      "linear-gradient(135deg, rgba(255,255,255,.12), rgba(200,255,61,.05)), radial-gradient(circle at 72% 28%, rgba(200,255,61,.2), transparent 30%), #111111",
    desc: "实时翻译来自麦克风或电脑的音频。",
  },
  {
    title: "音频模拟器",
    type: "VIBE CODING / TEXT TO SPEECH",
    video: "/assets/vibe-voice-simulator.mp4",
    image:
      "linear-gradient(135deg, rgba(200,255,61,.14), rgba(255,255,255,.02)), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 1px, transparent 1px 38px), #10120f",
    desc: "将文字转换成你指定的语音。",
  },
  {
    title: "FlyBird",
    type: "VIBE CODING / UNITY GAME",
    video: "/assets/vibe-flybird.mp4",
    image:
      "linear-gradient(135deg, rgba(255,255,255,.1), rgba(200,255,61,.08)), radial-gradient(circle at 28% 70%, rgba(200,255,61,.22), transparent 28%), #121212",
    desc: "第一次使用 Unity，体验制作一个简单的游戏。",
  },
];

const strengths = [
  [".NET 工程能力", ".NET Core、.NET Framework、WebApi、EF Core、Winform、WPF 与 C# 工具链。"],
  ["前端业务开发", "Vue、Angular、Ant Design、Bootstrap、jQuery、ECharts，能覆盖复杂表单和看板。"],
  ["数据库与中间件", "SQL Server、MySQL、达梦、Redis、RabbitMQ、SignalR、Docker 与部署排障。"],
  ["团队管理", "独立开发中小型项目，带领 5 人小团队完成需求对接、任务拆分、协调和培训。"],
];

const stats = [
  ["11+", "软件开发经验"],
  ["7", "核心任职经历"],
  ["5人", "团队管理"],
];

const buildingTags = [".NET", "Angular", "Winform", "SQL Server", "RabbitMQ", "VibeCoding"];

const hobbyPhotos = Array.from(
  { length: 55 },
  (_, index) => `/assets/hobbies/hobby-${String(index + 1).padStart(2, "0")}.jpg`,
);

function App() {
  return (
    <main>
      <Hero />
      <Experience />
      <Projects />
      <Strengths />
      <Hobbies />
      <Contact />
    </main>
  );
}

function Header() {
  return (
    <header className="site-header">
      <nav aria-label="主导航">
        <a href="#experience">经历</a>
        <a href="#projects">项目</a>
        <a href="#strengths">优势</a>
        <a href="#hobbies">爱好</a>
        <a href="#contact">联系</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-frame">
        <video className="hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            type="video/mp4"
          />
          <source src="/assets/hero-code-bg.mp4" type="video/mp4" />
        </video>
        <div className="noise-overlay" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <Header />
        <div className="hero-content">
          <div className="hero-heading-wrap">
            <p className="mono-line">.NET ENGINEER / SYSTEM BUILDER</p>
            <h1 aria-label={`${profile.name} ${profile.title}`}>
              {profile.displayName.split("").map((letter, index) => (
              <span className="word-pull" style={{ "--delay": `${index * 0.055}s` }} key={`${letter}-${index}`}>
                {letter}
              </span>
              ))}
            </h1>
          </div>
          <div className="hero-side">
            <div className="hero-info-list">
              <p>11年软件开发经验,曾在世界500强Accenture任职高级开发工程师</p>
              <p>专注技术精通.NET|Angular|Winform|SQLSever|VibeCoding</p>
              <p>领域方向企业ERP业务系统、自动化流程交付、仿真平台</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section profile-section">
      <SectionTitle index="01" title="个人经历" />
      <div className="profile-layout">
        <div className="avatar-card">
          <div className="avatar-glow" />
          <div className="avatar">
            <img src="/assets/avatar-jiaxing.jpg" alt={`${profile.name} 头像`} />
          </div>
          <p className="avatar-motto">
            Keep Learning
            <br />
            Keep Thinking
            <br />
            Keep Doing
            <br />
            Never Never Never Give Up
          </p>
        </div>
        <div className="profile-copy">
          <p className="profile-kicker">ABOUT ME</p>
          <h3>Hi, I am {profile.name}!</h3>
          <h2>{profile.summary}</h2>
          <div className="contact-grid">
            <div>
              <small>当前身份</small>
              <strong>{profile.title}</strong>
            </div>
            <div>
              <small>服务方向</small>
              <strong>ERP / 自动化 / 仿真平台</strong>
            </div>
            <a href={`mailto:${profile.email}`}>邮箱：{profile.email}</a>
            <a href={`tel:${profile.phone}`}>电话(微信)：{profile.phone}</a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              github：github.com/jiaxingli110
            </a>
          </div>
          <div className="stats-grid">
            {stats.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="building-row">
            <small>NOW BUILDING</small>
            <div>
              {buildingTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="career-path">
        <div className="career-head">
          <span>CAREER PATH</span>
          <strong>工作经历</strong>
        </div>
        <div className="career-line">
          {experiences.map(([time, title], index) => (
            <div
              className="career-point"
              style={{ "--point": `${experiences.length > 1 ? index * (93 / (experiences.length - 1)) + 1 : 50}%` }}
              key={time}
            >
              <i />
              <span>{time}</span>
              <b>{title}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="timeline">
        {experiences.map(([time, title, text]) => (
          <article key={time}>
            <span>{time}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [viewer, setViewer] = useState(null);

  return (
    <>
      <section id="projects" className="section projects-section">
        <SectionTitle index="02" title="精选项目" />
        <div className="project-group">
          <h3>古法编程</h3>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <ProjectMedia project={project} onOpen={setViewer} />
                <div className="project-info">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="project-group">
          <h3>Vibe Coding</h3>
          <div className="project-grid">
            {vibeProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <ProjectMedia project={project} onOpen={setViewer} />
                <div className="project-info">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {viewer ? <ImageLightbox viewer={viewer} onClose={() => setViewer(null)} /> : null}
    </>
  );
}

function ProjectMedia({ project, onOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (project.video) {
    return (
      <div className="project-image has-video">
        <video src={project.video} controls muted playsInline preload="metadata" />
      </div>
    );
  }

  if (!project.images) {
    return (
      <div className="project-image" style={{ background: project.image }}>
        <div className="mock-window">
          <span />
          <span />
          <span />
        </div>
        <div className="mock-lines">
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  const imageCount = project.images.length;
  const activeImage = project.images[activeIndex];
  const goToImage = (nextIndex) => {
    setActiveIndex((nextIndex + imageCount) % imageCount);
  };

  return (
    <div className="project-image has-carousel">
      <button
        className="project-carousel-stage"
        type="button"
        onClick={() => onOpen({ title: project.title, image: activeImage, index: activeIndex })}
        aria-label={`放大查看 ${project.title} 第 ${activeIndex + 1} 张截图`}
      >
        <img src={activeImage} alt={`${project.title} 截图 ${activeIndex + 1}`} />
      </button>
      {imageCount > 1 ? (
        <>
          <button
            className="carousel-control carousel-control-prev"
            type="button"
            onClick={() => goToImage(activeIndex - 1)}
            aria-label="上一张"
          >
            ‹
          </button>
          <button
            className="carousel-control carousel-control-next"
            type="button"
            onClick={() => goToImage(activeIndex + 1)}
            aria-label="下一张"
          >
            ›
          </button>
          <div className="carousel-dots" aria-label={`${project.title} 图片分页`}>
            {project.images.map((image, index) => (
              <button
                className={index === activeIndex ? "is-active" : ""}
                type="button"
                onClick={() => goToImage(index)}
                aria-label={`切换到第 ${index + 1} 张`}
                aria-pressed={index === activeIndex}
                key={image}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function ImageLightbox({ viewer, onClose }) {
  return (
    <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={`${viewer.title} 放大图`} onClick={onClose}>
      <div className="image-lightbox-panel" onClick={(event) => event.stopPropagation()}>
        <button className="image-lightbox-close" type="button" onClick={onClose} aria-label="关闭放大图">
          ×
        </button>
        <img src={viewer.image} alt={`${viewer.title} 截图 ${viewer.index + 1} 放大图`} />
        <p>
          {viewer.title} / 截图 {viewer.index + 1}
        </p>
      </div>
    </div>
  );
}

function Strengths() {
  return (
    <section id="strengths" className="section strengths-section">
      <SectionTitle index="03" title="个人优势" />
      <div className="strength-grid">
        {strengths.map(([title, text]) => (
          <article className="strength-card" key={title}>
            <span />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Hobbies() {
  const photosPerPage = 8;
  const pageCount = Math.ceil(hobbyPhotos.length / photosPerPage);
  const [page, setPage] = useState(0);
  const [viewer, setViewer] = useState(null);
  const pagePhotos = hobbyPhotos.slice(page * photosPerPage, (page + 1) * photosPerPage);
  const goToPage = (nextPage) => setPage((nextPage + pageCount) % pageCount);

  return (
    <>
      <section id="hobbies" className="section hobbies-section">
        <SectionTitle index="04" title="生活爱好" subtitle="照片" />
        <div className="hobby-gallery">
          <div className="hobby-grid" data-count={pagePhotos.length}>
            {pagePhotos.map((photo, index) => {
              const photoNumber = page * photosPerPage + index + 1;
              return (
                <button
                  className={`hobby-photo hobby-photo-${index + 1}`}
                  type="button"
                  onClick={() => setViewer({ title: "生活照片", image: photo, index: photoNumber - 1 })}
                  aria-label={`放大查看生活照片 ${photoNumber}`}
                  key={photo}
                >
                  <img src={photo} alt={`生活照片 ${photoNumber}`} loading="lazy" />
                </button>
              );
            })}
          </div>
          <button className="hobby-page-control hobby-page-prev" type="button" onClick={() => goToPage(page - 1)} aria-label="上一页照片">
            ‹
          </button>
          <button className="hobby-page-control hobby-page-next" type="button" onClick={() => goToPage(page + 1)} aria-label="下一页照片">
            ›
          </button>
          <div className="hobby-page-dots" aria-label="生活照片分页">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                className={index === page ? "is-active" : ""}
                type="button"
                onClick={() => goToPage(index)}
                aria-label={`跳转到第 ${index + 1} 页`}
                aria-pressed={index === page}
                key={index}
              />
            ))}
          </div>
        </div>
      </section>
      {viewer ? <ImageLightbox viewer={viewer} onClose={() => setViewer(null)} /> : null}
    </>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <p className="mono-line">AVAILABLE FOR PRODUCTIVE BUILDS</p>
      <h2>把想法落到系统里。</h2>
      <div className="contact-actions">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone}`}>{profile.phone}</a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </section>
  );
}

function SectionTitle({ index, title, subtitle }) {
  return (
    <div className="section-title">
      <span>{index}</span>
      <div>
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
    </div>
  );
}

export default App;

createRoot(document.getElementById("root")).render(<App />);
