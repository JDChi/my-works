import React from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { NotePencil } from "@phosphor-icons/react/dist/ssr/NotePencil";

const featured = [
  {
    name: "简红",
    description: "用 AI 识别小红书评论区里的推广信息。",
    url: "https://chromewebstore.google.com/detail/apbndkgkeiehlkcgpabhhgcjfhhnbjeg",
    image: "jianhong",
    alt: "简红在小红书评论上方标出「疑似推广」，保留原文和回复",
  },
  {
    name: "RepoMind",
    description: "对比 GitHub 仓库，帮你做技术选型。",
    url: "https://repomind.jdchi.tech/",
    image: "repomind",
    alt: "RepoMind 中已填入两个待比较的 GitHub 仓库",
  },
  {
    name: "MPM",
    description: "把模型更新，变成产品判断。",
    url: "https://mpm.jdchi.tech/",
    image: "mpm",
    alt: "MPM 的模型洞察首页，可按模型厂商筛选更新",
  },
  {
    name: "Insight a16z",
    description: "读懂 a16z 的文章与投资动态，发现 AI 新机会。",
    url: "https://insight-a16z.pages.dev/",
    image: "a16z",
    alt: "a16z AI 中文洞察站的最新文章与中文摘要",
  },
];

const more = [
  {
    name: "Gap Memo",
    description: "藏在 MacBook 刘海里的随手便签。",
    url: "https://github.com/JDChi/gap-memo/releases/latest",
  },
  {
    name: "WeReadBar",
    description: "在 Mac 菜单栏看微信读书的阅读热力图。",
    url: "https://wereadbar.jdchi.tech/",
    icon: "wereadbar.webp",
  },
  {
    name: "Stillish",
    description: "把视频和 GIF 转成实况照片。",
    url: "https://github.com/JDChi/stillish/releases/latest",
    icon: "stillish.webp",
  },
  {
    name: "Wallframe",
    description: "为喜欢的壁纸制作手机、平板和电脑效果图。",
    url: "https://github.com/JDChi/Wallframe",
    icon: "wallframe.svg",
  },
  {
    name: "微小读",
    description: "给微信读书网页版加上搜索记录和快捷入架。",
    url: "https://chromewebstore.google.com/detail/hphcgidfoaoaialodjonbchniaaoenki",
    icon: "wee-read.png",
  },
];

function ExternalLink({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" weight="bold" size="1.15em" />
    </a>
  );
}

export function App() {
  return (
    <>
      <header>
        <img src="./images/cc.webp" width="40" height="32" alt="" />
        <ExternalLink href="https://github.com/JDChi">GitHub</ExternalLink>
      </header>
      <main>
        <div className="intro">
          <h1>Charles Chi <span>AI Native Builder</span></h1>
          <p>探索 AI 的可能性，也做一些自己喜欢的小产品。</p>
        </div>
        <section aria-labelledby="featured">
          <h2 id="featured">精选作品</h2>
          <div className="gallery">
            {featured.map(({ name, description, url, image, alt }, index) => (
              <article key={name}>
                <div className={'stage ' + image} data-jianhong-demo={image === "jianhong" ? "" : undefined}>
                  <img src={'./images/' + image + '.webp'} alt={alt}
                    loading={index < 2 ? "eager" : "lazy"} />
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
                <ExternalLink href={url} className="visit">
                  查看项目<span className="sr-only">　{name}</span>
                </ExternalLink>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="more">
          <h2 id="more">独立创作</h2>
          <ul>
            {more.map(({ name, description, url, icon }) => (
              <li key={name}>
                <ExternalLink href={url}>
                  {icon ? <img src={'./images/' + icon} alt="" width="44" height="44" loading="lazy" />
                    : <NotePencil size={44} weight="duotone" aria-hidden="true" />}
                  <div>
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </div>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
