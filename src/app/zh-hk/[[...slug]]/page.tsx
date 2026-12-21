import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { RelatedBlock, ServiceAreas } from "@/components/RelatedBlock";
import { projects } from "@/data/content";
import { contact } from "@/data/site";
import { getPost, posts } from "@/data/posts";
import { getService, serviceDetails } from "@/data/serviceDetails";
import { articleSchema, breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const pages: Record<string, { title: string; description: string }> = {
  "": { title: "香港資訊科技支援及硬件", description: "VK International Limited 在屯門提供硬件採購、遙距及到場支援、辦公室搬遷及保養合約。電話 +852 5428 3764。" },
  services: { title: "香港資訊科技服務", description: "屯門 VK International Limited 的硬件、支援、搬遷、保養、辦公室用品及項目外判。" },
  procurement: { title: "香港資訊科技硬件採購", description: "為香港辦公室採購、檢查及送達電腦、伺服器和網絡設備，並可按報價安排設定及安裝。" },
  projects: { title: "香港資訊科技項目", description: "辦公室搬遷、硬件部署、網絡設定及持續支援項目。" },
  partners: { title: "合作夥伴", description: "VK International Limited 在香港協調資訊科技工作，並與印度的 MSP Professionals 合作處理合適的遙距支援。" },
  blog: { title: "香港辦公室指南", description: "VK International Limited 撰寫的搬遷、保養合約、支援及硬件說明。這些不是報價。" },
  contact: { title: "聯絡屯門辦事處", description: "致電或 WhatsApp +852 5428 3764，或電郵 support@vkinternationallimited.com。Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong。" },
  "about-us": { title: "關於 VK International", description: "VK International Limited 是屯門 Kin Wing Commercial Building 的資訊科技公司。印度伙伴是 MSP Professionals。" },
  privacy: { title: "私隱", description: "VK International Limited 如何處理你在表格留下的姓名、電郵及訊息。保留期限屬 [CONFIRM]。" },
  terms: { title: "條款", description: "本網站的頁面是說明。工作在你接受書面報價後開始。正式法律用字屬 [CONFIRM]。" },
  "hong-kong-it-support": { title: "香港資訊科技支援", description: "由屯門安排香港各區的遙距及上門資訊科技支援、硬件採購及辦公室搬遷。" },
  "tsim-sha-tsui-it-support": { title: "尖沙咀資訊科技支援", description: "為尖沙咀辦公室安排資訊科技支援、硬件及搬遷服務。" },
  "kowloon-it-support": { title: "九龍資訊科技支援", description: "為九龍辦公室安排遙距及上門資訊科技支援、硬件採購及搬遷服務。" },
  "india-it-support": { title: "印度遙距支援夥伴", description: "VK International Limited 與印度 Kishtwar 的 MSP Professionals 合作處理合適的遙距資訊科技工作。" },
};

const projectTranslations: Record<string, { title: string; category: string; description: string }> = {
  "blaze-consultancy-office-relocation": { title: "辦公室搬遷項目", category: "搬遷", description: "協調辦公桌、電話及網絡設備搬遷的規劃工作。詳細資料及數字請以正式確認為準。" },
  "corporate-hardware-rollout": { title: "辦公電腦部署", category: "採購", description: "為辦公室部署預先準備及設定商用手提電腦。" },
  "small-office-it-setup": { title: "小型辦公室資訊科技設定", category: "設定", description: "一次到訪完成網絡、工作站及打印機設定。" },
  "retail-amc": { title: "零售連鎖店年度保養合約", category: "支援", description: "為不同分店安排定期到訪及備用零件。" },
  "multi-site-remote-support": { title: "多地點企業遙距支援", category: "支援", description: "由同一服務台支援香港多個地點。" },
  "hardware-refresh": { title: "硬件更新計劃", category: "採購", description: "分階段更換舊有桌面電腦，盡量避免影響工作日運作。" },
};

const pageSections: Record<string, { heading: string; body: string }[]> = {
  procurement: [
    { heading: "可採購的設備", body: "手提電腦及桌面電腦、伺服器及網絡設備、顯示器及周邊設備、打印機及碳粉、線材配件，以及辦公傢俬和文具。設備會按你的實際需要報價，而非套用一份通用價目表。" },
    { heading: "由需求到交付", body: "先確認數量、品牌、保養及所需日期，再提供書面報價。確認後採購並檢查設備；如報價包括設定或安裝，亦會按約定完成。" },
    { heading: "索取報價", body: "請提供設備清單、座位數目及預計使用日期。我們會確認供貨時間、保養及報價包含的工作。" },
  ],
  partners: [
    { heading: "香港本地協調", body: "VK International Limited 由屯門安排香港本地工作及上門服務，並會在開始前確認負責人、工作範圍和交接方式。" },
    { heading: "印度遙距支援夥伴", body: "MSP Professionals 位於印度查謨和克什米爾 Kishtwar，會與香港團隊協調合適的遙距資訊科技工作。香港客戶仍可聯絡屯門辦事處。" },
    { heading: "清晰分工", body: "每項工作開始前會確認由本地團隊或合作夥伴負責，以及工作時段和交付內容。上門工程由香港團隊安排。" },
  ],
  "about-us": [
    { heading: "屯門的香港資訊科技公司", body: "VK International Limited 位於屯門，為香港企業安排硬件採購、遙距及上門支援、辦公室資訊科技搬遷和保養服務。" },
    { heading: "務實的工作方式", body: "我們先了解設備、座位、地點和時間，再確認書面報價及工作範圍。需要時亦可把設備設定、交付和後續支援一併安排。" },
    { heading: "聯絡我們", body: "致電或 WhatsApp +852 5428 3764，或電郵 support@vkinternationallimited.com。" },
  ],
  privacy: [
    { heading: "我們收集的資料", body: "當你使用聯絡表格時，我們會收到你提供的姓名、電郵地址及訊息，以便回覆查詢和跟進所要求的服務。" },
    { heading: "資料用途及保留", body: "資料只會用於處理你的查詢、提供相關服務及履行法律責任。資料保留期限及刪除安排仍需確認；如有疑問，請聯絡 support@vkinternationallimited.com。" },
    { heading: "聯絡方式", body: "如要查詢、更正或要求刪除你提交的資料，請電郵 support@vkinternationallimited.com。正式政策內容及保留期限尚待確認。" },
  ],
  terms: [
    { heading: "網站資料", body: "本網站內容只供一般參考，不構成報價、服務保證或已確認的工作安排。服務供應及時間須按個別情況確認。" },
    { heading: "報價及工作範圍", body: "工作會在你接受 VK International Limited 提供的書面報價後開始。設備、保養、時間及其他條件以該報價及雙方書面確認為準。" },
    { heading: "正式條款", body: "本頁的法律文字仍需由法律顧問確認；在確認前不應視為完整合約條款。" },
  ],
  "hong-kong-it-support": [
    { heading: "香港各區的支援", body: "屯門辦事處為香港企業安排遙距支援及上門工程，服務範圍包括新界、九龍及香港島。實際到訪時間及工作範圍會先行確認。" },
    { heading: "硬件與辦公室搬遷", body: "除故障排除外，亦可按報價採購及設定設備、整理佈線，或搬遷並重新接駁辦公室電腦和網絡。" },
    { heading: "先聯絡服務台", body: "致電或 WhatsApp +852 5428 3764，說明地點、設備和問題，方便我們確認合適的支援方式。" },
  ],
  "tsim-sha-tsui-it-support": [
    { heading: "尖沙咀辦公室支援", body: "我們由屯門安排尖沙咀辦公室的遙距支援及上門資訊科技工作。大廈進出、上落貨和施工時段可能各有規定，預約前請先確認。" },
    { heading: "辦公室搬遷及硬件", body: "可按報價協助電腦和網絡設備採購、設定、標籤、搬運及重新接駁。工作日期及範圍會在開始前確認。" },
  ],
  "kowloon-it-support": [
    { heading: "九龍辦公室支援", body: "屯門服務台為九龍企業安排遙距協助及所需的上門工程。實際到訪安排視乎地點、工作內容及可預約時段。" },
    { heading: "設備、網絡及搬遷", body: "服務可包括硬件採購、網絡設定、辦公室資訊科技搬遷，以及按書面範圍安排的持續支援。" },
  ],
  "india-it-support": [
    { heading: "與香港團隊協調的遙距支援", body: "MSP Professionals 是位於印度查謨和克什米爾 Kishtwar 的合作夥伴，會與 VK International Limited 協調合適的遙距工作。這不是第二個香港辦事處。" },
    { heading: "香港聯絡方式", body: "香港客戶請致電或 WhatsApp +852 5428 3764，由屯門服務台確認工作安排。MSP Professionals 電話為 +91 8716917956。" },
  ],
};

export function generateStaticParams() {
  const fixed = ["", "services", "blog", "contact", "about-us", "privacy", "terms", "procurement", "projects", "partners", "hong-kong-it-support", "tsim-sha-tsui-it-support", "kowloon-it-support", "india-it-support"];
  return [
    ...fixed.map((path) => ({ slug: path ? path.split("/") : [] })),
    ...serviceDetails.map((item) => ({ slug: ["services", item.slug] })),
    ...posts.map((item) => ({ slug: ["blog", item.slug] })),
    ...projects.map((item) => ({ slug: ["projects", item.slug] })),
  ];
}

function keyOf(slug?: string[]) {
  return (slug ?? []).join("/");
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = keyOf(slug);
  const service = key.startsWith("services/") ? getService(key.slice(9)) : undefined;
  const post = key.startsWith("blog/") ? getPost(key.slice(5)) : undefined;
  const project = key.startsWith("projects/") ? projects.find((item) => item.slug === key.slice(9)) : undefined;
  const found = service
    ? { title: service.zhTitle, description: service.zhDescription }
    : post
      ? { title: post.zhTitle, description: post.zhDescription }
      : project
        ? { title: projectTranslations[project.slug].title, description: projectTranslations[project.slug].description }
        : pages[key] ?? (key ? { title: "VK International", description: "屯門 VK International Limited 的中文頁面。" } : pages[""]);
  if (!service && !post && !project && key && !pages[key]) {
    return { title: "找不到頁面", robots: { index: false, follow: false } };
  }
  return pageMeta({ title: found.title, description: found.description, path: `/zh-hk${key ? `/${key}` : ""}`, locale: "zh-HK" });
}

export default async function ZhPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const key = keyOf(slug);
  const path = `/zh-hk${key ? `/${key}` : ""}`;
  if (key.startsWith("services/") && !getService(key.slice(9))) notFound();
  if (key.startsWith("blog/") && !getPost(key.slice(5))) notFound();
  const project = key.startsWith("projects/") ? projects.find((item) => item.slug === key.slice(9)) : undefined;
  const known = key === "" || key in pages || key.startsWith("services/") && Boolean(getService(key.slice(9))) || key.startsWith("blog/") && Boolean(getPost(key.slice(5))) || Boolean(project);
  if (!known) notFound();
  const service = key.startsWith("services/") ? getService(key.slice(9)) : undefined;
  const post = key.startsWith("blog/") ? getPost(key.slice(5)) : undefined;
  const title = service?.zhTitle ?? post?.zhTitle ?? (project ? projectTranslations[project.slug].title : undefined) ?? pages[key]?.title ?? "VK International";
  const description = service?.zhDescription ?? post?.zhDescription ?? (project ? projectTranslations[project.slug].description : undefined) ?? pages[key]?.description ?? "屯門 VK International Limited。";
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema(path, title, description, "zh-HK")} />
      <JsonLd data={breadcrumbSchema([{ name: "主頁", path: "/zh-hk" }, { name: title, path }])} />
      {service ? <JsonLd data={serviceSchema(service.zhTitle, service.zhDescription)} /> : null}
      {service ? <JsonLd data={faqSchema(service.faqs.map((item) => ({ q: item.zhQ, a: item.zhA })))} /> : null}
      {post ? <JsonLd data={articleSchema({ title: post.zhTitle, description: post.zhDescription, path, datePublished: post.datePublished, dateModified: post.dateModified, locale: "zh-HK" })} /> : null}
      <Breadcrumbs items={[{ name: "主頁", path: "/zh-hk" }, ...(key ? [{ name: title, path }] : [])]} />
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[40px] leading-[1.1]">{title}</h1>
      <p className="mt-5 max-w-3xl break-words text-[18px] leading-7 text-muted">{service?.zhIntro ?? post?.zhSummary ?? (project ? projectTranslations[project.slug].description : undefined) ?? description}</p>
      {key === "" || key === "services" ? (
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {serviceDetails.map((item) => (
            <li key={item.slug} className="py-4">
              <Link className="link-underline font-[family-name:var(--font-fraunces)] text-[22px]" href={`/zh-hk/services/${item.slug}`}>{item.zhTitle}</Link>
              <p className="mt-1 text-[16px] leading-7 text-muted">{item.zhDescription}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {key === "blog" ? (
        <ul className="mt-10 space-y-6">
          {posts.map((item) => (
            <li key={item.slug}>
              <Link className="link-underline font-[family-name:var(--font-fraunces)] text-[22px]" href={`/zh-hk/blog/${item.slug}`}>{item.zhTitle}</Link>
              <p className="mt-1 text-[16px] leading-7 text-muted">{item.zhSummary}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {pageSections[key] ? (
        <div className="mt-10 max-w-3xl space-y-8">
          {pageSections[key].map((section) => (
            <section key={section.heading} className="border-t border-border pt-6">
              <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">{section.heading}</h2>
              <p className="mt-3 break-words text-[16px] leading-7 text-muted">{section.body}</p>
            </section>
          ))}
        </div>
      ) : null}
      {key === "projects" ? (
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {projects.map((item) => {
            const translated = projectTranslations[item.slug];
            return (
              <li key={item.slug} className="py-5">
                <Link className="link-underline font-[family-name:var(--font-fraunces)] text-[22px]" href={`/zh-hk/projects/${item.slug}`}>{translated.title}</Link>
                <p className="mt-1 text-[13px] text-mark">{translated.category}</p>
                <p className="mt-2 text-[16px] leading-7 text-muted">{translated.description}</p>
              </li>
            );
          })}
        </ul>
      ) : null}
      {project ? (
        <>
          <p className="mt-6 text-[13px] text-mark">{projectTranslations[project.slug].category}</p>
          <p className="mt-3 max-w-3xl text-[16px] leading-7 text-muted">項目資料以已確認的工作範圍為準；草稿中的未確認數字不會作為承諾。</p>
          <p className="mt-8 text-[16px] leading-7 text-muted">如你正計劃類似工作，請提供地點、座位數目及預計日期，我們會確認可行的安排。</p>
          <Link href="/zh-hk/contact" className="link-underline mt-6 inline-block text-accent">聯絡我們，討論你的項目</Link>
        </>
      ) : null}
      {key === "contact" ? (
        <section className="mt-10 max-w-3xl rounded-[8px] border border-border bg-surface-1 p-5 sm:p-8" aria-labelledby="zh-contact-heading">
          <h2 id="zh-contact-heading" className="font-[family-name:var(--font-fraunces)] text-[28px]">傳送查詢</h2>
          <p className="mt-2 text-[16px] leading-7 text-muted">提供姓名、電郵及需要協助的事項，香港團隊會跟進。</p>
          <div className="mt-6"><ContactForm locale="zh-HK" /></div>
        </section>
      ) : null}
      {service ? (
        <>
          <h2 className="mt-10 font-[family-name:var(--font-fraunces)] text-[28px]">適合對象</h2>
          <p className="mt-3 text-[16px] leading-7 text-muted">{service.zhAudience}</p>
          <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">包括什麼</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-7 text-muted">{service.zhIncluded.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">過程</h2>
          <ol className="mt-3 space-y-3">{service.steps.map((step, index) => <li key={step.zhTitle} className="text-[16px] leading-7 text-muted">{index + 1}. {step.zhTitle}。{step.zhBody}</li>)}</ol>
          <h2 className="mb-4 mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">問題</h2>
          <FaqList items={service.faqs.map((item) => ({ q: item.zhQ, a: item.zhA }))} />
        </>
      ) : null}
      {post ? post.sections.map((section) => (
        <section key={section.zhHeading} className="mt-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">{section.zhHeading}</h2>
          {section.zhParagraphs.map((paragraph) => <p key={paragraph.slice(0, 24)} className="mt-3 text-[16px] leading-7 text-muted">{paragraph}</p>)}
        </section>
      )) : null}
      {post ? <p className="mt-8 text-[16px] leading-7">{post.zhConclusion}</p> : null}
      <p className="mt-8 text-[16px]">
        <a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a>
        {" · "}
        <a className="link-underline text-accent" href={contact.whatsapp}>WhatsApp</a>
        {key === "contact" ? <>{" · "}<a className="link-underline text-accent" href={`mailto:${contact.email}`}>{contact.email}</a></> : null}
      </p>
      {key === "" || key === "services" || service ? <RelatedBlock title="相關服務" links={serviceDetails.slice(0, 4).map((item) => ({ href: `/zh-hk/services/${item.slug}`, label: item.zhTitle }))} /> : null}
      <ServiceAreas zh />
    </main>
  );
}
