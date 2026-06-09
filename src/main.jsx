import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const profile = {
  name: "车佳兴",
  title: ".NET / C# 全栈开发工程师",
  email: "471075887@qq.com",
  github: "https://github.com/471075887",
  phone: "15640933821",
  location: "大连 / 北京 / Remote",
  summary:
    "11 年 B/S 与 C/S 系统开发经验，长期从事 .NET 后端、前端业务系统、仿真平台、自动化流程和企业级工具建设。能独立完成中小型项目，也能带领小团队完成需求对接、任务拆分、交付部署和客户培训。",
};

const experiences = [
  ["2025.03 - 2026.03", "北京易桥凯丰模拟科技有限公司", "C# 开发工程师，负责实时作战态势演示系统、防空反导系统及遗留系统维护。"],
  ["2023.10 - 2024.12", "大连馨鑫科技有限公司", "C# 开发工程师，为企业客户提供技术咨询、需求定制、工具开发与基础架构搭建。"],
  ["2021.06 - 2023.08", "埃森哲信息技术有限公司", "全栈开发工程师，服务内部 BPO、HR、财务业务系统，建设数据分析和自动化解决方案。"],
  ["2019.04 - 2021.06", "英特仿真技术有限公司", "C# 开发工程师，参与仿真管理平台、求解器接入、实验流程和客户现场交付。"],
];

const projects = [
  {
    title: "实时作战态势演示系统",
    type: ".NET 8 / Vue / DM / Dify / Ollama",
    image:
      "linear-gradient(135deg, rgba(35,211,255,.28), rgba(255,255,255,.03)), radial-gradient(circle at 70% 20%, rgba(118,255,224,.38), transparent 30%), #111820",
    desc: "解析作战概念文档并将兵力部署、指挥链、杀伤链等要素可视化到地图，支持实验设计、效能评估和分析报表生成。",
  },
  {
    title: "Procurement Plus",
    type: ".NET 6 / Angular / Ant Design / ECharts",
    image:
      "linear-gradient(135deg, rgba(125,157,255,.22), rgba(255,255,255,.03)), repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 68px), #0e141b",
    desc: "面向采购财务流程的数据管理与统计系统，覆盖账务、发票、物料、任务分配、审核、报表和自动催账通知。",
  },
  {
    title: "Ashi 自动化流程构建",
    type: "C# / Selenium / Quartz / RabbitMQ / Winform",
    image:
      "linear-gradient(135deg, rgba(34,255,176,.2), rgba(255,255,255,.02)), radial-gradient(circle at 20% 80%, rgba(35,211,255,.32), transparent 34%), #10161d",
    desc: "独立完成自动化流程，从任务生成、RPA 下载、Excel/PDF 处理、邮件附件解析到数据入库和消息提醒。",
  },
  {
    title: "固冲发动机平台项目",
    type: "WPF / Prism / DevExpress / Redis / RabbitMQ",
    image:
      "linear-gradient(135deg, rgba(255,255,255,.08), rgba(35,211,255,.12)), radial-gradient(circle at 78% 72%, rgba(138,160,255,.34), transparent 32%), #0d131a",
    desc: "面向航天发动机仿真实验的平台，负责需求分析、模块拆分、实验流程、报告生成、超算对接和现场部署。",
  },
];

const strengths = [
  [".NET 工程能力", ".NET Core、.NET Framework、WebApi、EF Core、Winform、WPF 与 C# 工具链。"],
  ["前端业务开发", "Vue、Angular、Ant Design、Bootstrap、jQuery、ECharts，能覆盖复杂表单和看板。"],
  ["数据库与中间件", "SQL Server、MySQL、达梦、Redis、RabbitMQ、SignalR、Docker 与部署排障。"],
  ["交付与带队", "独立开发中小型项目，带领 6 人小团队完成需求对接、任务拆分、协调和培训。"],
];

function App() {
  return (
    <main>
      <Hero />
      <Experience />
      <Projects />
      <Strengths />
      <Contact />
    </main>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="返回首页">
        {profile.name}
      </a>
      <nav aria-label="主导航">
        <a href="#experience">经历</a>
        <a href="#projects">项目</a>
        <a href="#strengths">优势</a>
        <a href="#contact">联系</a>
      </nav>
      <a className="contact-button" href={`mailto:${profile.email}`}>
        联系我
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <video className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src="/assets/hero-code-bg.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" aria-hidden="true" />
      <Header />
      <div className="hero-content">
        <p className="mono-line">PROGRAMMER / SYSTEM BUILDER</p>
        <h1>
          .NET 全栈
          <span>把复杂业务做成稳定系统</span>
        </h1>
        <p className="hero-copy">
          11 年企业级软件开发经验，熟悉业务系统、仿真平台、自动化流程和客户现场交付。
        </p>
        <div className="hero-actions">
          <a href="#projects">查看项目</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <div className="scroll-marker" aria-hidden="true">
        Scroll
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
            <span>{profile.name.slice(0, 1)}</span>
          </div>
          <p>{profile.title}</p>
        </div>
        <div className="profile-copy">
          <h2>{profile.summary}</h2>
          <div className="contact-grid">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              github.com/471075887
            </a>
            <span>{profile.location}</span>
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
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <SectionTitle index="02" title="精选项目" />
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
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
            <div className="project-info">
              <span>{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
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

function SectionTitle({ index, title }) {
  return (
    <div className="section-title">
      <span>{index}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default App;

createRoot(document.getElementById("root")).render(<App />);
