import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import BlurText from "./components/BlurText";
import GlareHover from "./components/GlareHover";
import DomeGallery from "./components/DomeGallery";
import OpeningOverlay from "./components/OpeningOverlay";
import ShinyText from "./components/ShinyText";
import SplitText from "./components/SplitText";
import TextDock from "./components/TextDock";
import usePortfolioMotion from "./hooks/usePortfolioMotion";
import "./index.css";

const LightRays = lazy(() => import("./components/LightRays"));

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
  const appRef = useRef(null);
  usePortfolioMotion(appRef);

  return (
    <main ref={appRef}>
      <Suspense fallback={null}>
        <LightRays
          className="global-light-rays"
          raysOrigin="top-center"
          raysColor="#d7ff78"
          raysSpeed={0.28}
          lightSpread={0.86}
          rayLength={1.8}
          followMouse
          mouseInfluence={0.07}
          noiseAmount={0.1}
          distortion={0.035}
        />
      </Suspense>
      <OpeningOverlay />
      <Header />
      <Hero />
      <div className="portfolio-content">
        <Experience />
        <Projects />
        <Strengths />
        <Hobbies />
        <Contact />
      </div>
    </main>
  );
}

function Header() {
  const items = [
    { href: "#experience", label: "经历" },
    { href: "#projects", label: "项目" },
    { href: "#strengths", label: "优势" },
    { href: "#hobbies", label: "爱好" },
    { href: "#contact", label: "联系" },
  ];

  return (
    <header className="site-header">
      <TextDock items={items} ariaLabel="主导航" />
    </header>
  );
}

function Hero() {
  const videoRef = useRef(null);
  const isMobile = window.matchMedia("(max-width: 620px)").matches;
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [heroTitleInteractive, setHeroTitleInteractive] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("x5-playsinline", "true");

    const playVideo = () => {
      if (document.hidden) return;
      video.play().catch(() => {});
    };
    const resumeVideo = () => {
      if (!document.hidden) playVideo();
    };

    playVideo();
    document.addEventListener("WeixinJSBridgeReady", playVideo);
    document.addEventListener("touchstart", playVideo, { passive: true, once: true });
    document.addEventListener("visibilitychange", resumeVideo);
    window.addEventListener("pageshow", playVideo);

    return () => {
      document.removeEventListener("WeixinJSBridgeReady", playVideo);
      document.removeEventListener("touchstart", playVideo);
      document.removeEventListener("visibilitychange", resumeVideo);
      window.removeEventListener("pageshow", playVideo);
    };
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="hero-frame">
        <picture className="hero-motion-fallback" aria-hidden="true">
          <source media="(max-width: 620px)" srcSet="/assets/hero-scene-mobile-v2.gif" />
          <img src="/assets/hero-scene-desktop-v2.jpg" alt="" />
        </picture>
        <video
          className={`hero-video${isVideoPlaying ? " is-playing" : ""}`}
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={isMobile ? "/assets/hero-scene-mobile-v2.jpg" : "/assets/hero-scene-desktop-v2.jpg"}
          onPlaying={() => setIsVideoPlaying(true)}
          onPause={() => setIsVideoPlaying(false)}
          aria-hidden="true"
          src={isMobile ? "/assets/hero-scene-mobile-v2.mp4" : "/assets/hero-scene-desktop-v2.mp4"}
        />
        <div className="noise-overlay" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-heading-wrap">
            <p className="mono-line">.NET ENGINEER / SYSTEM BUILDER</p>
            {heroTitleInteractive ? (
              <BlurText
                text={profile.displayName}
                animateBy="letters"
                direction="bottom"
                delay={90}
                trigger="hover"
                tag="h1"
                className="hero-blur-title hero-split-title"
                aria-label={`${profile.name} ${profile.title}`}
              />
            ) : (
              <SplitText
                tag="h1"
                text={profile.displayName}
                className="hero-split-title"
                delay={58}
                duration={1.25}
                ease="expo.out"
                from={{ opacity: 0, yPercent: 120, filter: "blur(14px)", scaleX: 0.72 }}
                to={{ opacity: 1, yPercent: 0, filter: "blur(0px)", scaleX: 1 }}
                startDelay={0.72}
                triggerOnView={false}
                maskOverflow={false}
                onLetterAnimationComplete={() => setHeroTitleInteractive(true)}
                aria-label={`${profile.name} ${profile.title}`}
              />
            )}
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
    <section id="experience" className="section profile-section" data-motion-section>
      <SectionTitle index="01" title="个人经历" />
      <div className="profile-layout">
        <GlareHover className="avatar-card" data-motion-item>
          <div className="avatar-glow" />
          <div className="avatar">
            <img src="/assets/avatar-jiaxing.jpg" alt={`${profile.name} 头像`} loading="lazy" decoding="async" />
          </div>
          <p className="avatar-motto">
            <ShinyText
              text={"Keep Learning\nKeep Thinking\nKeep Doing\nNever Never Never Give Up"}
              speed={3.6}
              delay={1.2}
              color="rgba(181, 184, 174, 0.72)"
              shineColor="#ffffff"
              spread={115}
              direction="left"
            />
          </p>
        </GlareHover>
        <GlareHover className="profile-copy" data-motion-item>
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
        </GlareHover>
      </div>
      <div className="career-path" data-motion-item>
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
          <article key={time} data-motion-item>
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
      <section id="projects" className="section projects-section" data-motion-section>
        <SectionTitle index="02" title="精选项目" />
        <div className="project-group">
          <h3 data-motion-label>古法编程</h3>
          <div className="project-grid">
            {projects.map((project) => (
              <GlareHover as="article" className="project-card" key={project.title} data-motion-item>
                <ProjectMedia project={project} onOpen={setViewer} />
                <div className="project-info">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </GlareHover>
            ))}
          </div>
        </div>
        <div className="project-group">
          <h3 data-motion-label>Vibe Coding</h3>
          <div className="project-grid">
            {vibeProjects.map((project) => (
              <GlareHover as="article" className="project-card" key={project.title} data-motion-item>
                <ProjectMedia project={project} onOpen={setViewer} />
                <div className="project-info">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </GlareHover>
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
      <div className="project-image has-video" data-motion-media>
        <video src={project.video} controls muted playsInline preload="none" />
      </div>
    );
  }

  if (!project.images) {
    return (
      <div className="project-image" style={{ background: project.image }} data-motion-media>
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
    <div className="project-image has-carousel" data-motion-media>
      <button
        className="project-carousel-stage"
        type="button"
        onClick={() => onOpen({ title: project.title, image: activeImage, index: activeIndex })}
        aria-label={`放大查看 ${project.title} 第 ${activeIndex + 1} 张截图`}
      >
        <img
          src={activeImage}
          alt={`${project.title} 截图 ${activeIndex + 1}`}
          loading="lazy"
          decoding="async"
        />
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
        <img src={viewer.image} alt={`${viewer.title} 截图 ${viewer.index + 1} 放大图`} decoding="async" />
        <p>
          {viewer.title} / 截图 {viewer.index + 1}
        </p>
      </div>
    </div>
  );
}

function Strengths() {
  return (
    <section id="strengths" className="section strengths-section" data-motion-section>
      <SectionTitle index="03" title="个人优势" />
      <div className="strength-grid">
        {strengths.map(([title, text]) => (
          <GlareHover as="article" className="strength-card" key={title} data-motion-item>
            <span />
            <h3>{title}</h3>
            <p>{text}</p>
          </GlareHover>
        ))}
      </div>
    </section>
  );
}

function Hobbies() {
  return (
    <section id="hobbies" className="section hobbies-section" data-motion-section>
      <SectionTitle index="04" title="生活爱好" subtitle="照片" />
      <div className="hobby-gallery" data-motion-item>
        <DomeGallery images={hobbyPhotos} />
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 3.8 9 3.2l2.1 4.9-1.6 1.3a15.4 15.4 0 0 0 5.1 5.1l1.3-1.6 4.9 2.1-.6 2.4c-.3 1.3-1.5 2.2-2.8 2.1C10.7 18.9 5.1 13.3 4.5 6.6c-.1-1.3.8-2.5 2.1-2.8Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 2.9.9.1-.7.4-1.1.6-1.3-2.3-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.6 4.9.4.3.7 1 .7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section" data-motion-section>
      <p className="mono-line" data-motion-label>AVAILABLE FOR PRODUCTIVE BUILDS</p>
      <BlurText
        text="把想法落到系统里。"
        animateBy="letters"
        direction="bottom"
        delay={90}
        trigger="hover"
        tag="h2"
        className="contact-blur-title"
      />
      <div className="contact-actions">
        <a href={`mailto:${profile.email}`} aria-label="发送邮件" title={profile.email} data-motion-item>
          <MailIcon />
        </a>
        <a href={`tel:${profile.phone}`} aria-label="拨打电话" title={profile.phone} data-motion-item>
          <PhoneIcon />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="访问 GitHub" title="GitHub" data-motion-item>
          <GitHubIcon />
        </a>
      </div>
    </section>
  );
}

function SectionTitle({ index, title, subtitle }) {
  return (
    <div className="section-title" data-motion-title>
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
