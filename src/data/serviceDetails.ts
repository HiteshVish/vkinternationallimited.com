export type Faq = { q: string; a: string; zhQ: string; zhA: string };

export type ServiceDetail = {
  slug: string;
  title: string;
  zhTitle: string;
  description: string;
  zhDescription: string;
  updated: string;
  intro: string;
  zhIntro: string;
  audience: string;
  zhAudience: string;
  included: string[];
  zhIncluded: string[];
  steps: { title: string; body: string; zhTitle: string; zhBody: string }[];
  faqs: Faq[];
  related: string[];
};

const phone = "Call or WhatsApp +852 5428 3764, or email support@vkinternationallimited.com.";

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "it-hardware-procurement",
    title: "IT hardware procurement",
    zhTitle: "資訊科技硬件採購",
    description: "VK International Limited sources, checks, and delivers business laptops, servers, and network gear for Hong Kong offices from Tsim Sha Tsui.",
    zhDescription: "VK International Limited 在尖沙咀為香港辦公室報價、檢查及送達商用手提電腦、伺服器及網絡設備。",
    updated: "2026-12-18",
    intro: "IT hardware procurement at VK International Limited means we quote, buy, check, and deliver equipment for a Hong Kong office, then install it if you want that in the same job. The desk is in Tsim Sha Tsui.",
    zhIntro: "VK International Limited 的硬件採購，是為香港辦公室報價、購買、檢查及送達設備，需要時一併安裝。辦事處在尖沙咀。",
    audience: "Offices that need laptops, desktops, monitors, switches, or a small server and do not want to chase vendors themselves.",
    zhAudience: "需要手提電腦、桌面電腦、顯示屏、交換器或小型伺服器，又不想自行跟進供應商的辦公室。",
    included: ["A written quote before anything is ordered", "Brand, warranty, and lead time on the quote", "Imaging and desk setup when that is part of the job", "Delivery in Hong Kong"],
    zhIncluded: ["落單前先有書面報價", "報價列出品牌、保養及交貨時間", "如工作範圍包括，會預先安裝並在座位設定", "香港送貨"],
    steps: [
      { title: "Tell us the seats", body: "How many people, which brands you already use, and the date the desks must work.", zhTitle: "說明座位數目", zhBody: "多少人、現用品牌，以及座位必須可用的日期。" },
      { title: "Read the quote", body: "We write the price, warranty, and what setup includes. We do not publish a public price list.", zhTitle: "閱讀報價", zhBody: "我們寫下價錢、保養及安裝範圍。網站不刊登公開價目。" },
      { title: "We buy and check", body: "Hardware is checked before it goes to the office.", zhTitle: "購買及檢查", zhBody: "設備送到辦公室前會先檢查。" },
      { title: "Delivery", body: "We deliver and, if agreed, place and test the machines.", zhTitle: "送達", zhBody: "我們送貨，如已同意，會放置並測試機器。" },
    ],
    faqs: [
      { q: "Do you only sell hardware?", a: "No. The same company can install it and stay on a support contract.", zhQ: "你們是否只賣硬件？", zhA: "不是。同一間公司可以安裝，並以支援合約繼續跟進。" },
      { q: "Can I choose the brand?", a: "Yes. Tell us the brand you already use, or ask us to suggest one for the job.", zhQ: "我可否指定品牌？", zhA: "可以。告訴我們你現用的品牌，或請我們按工作建議。" },
      { q: "Where is the equipment delivered?", a: "To the Hong Kong address on the quote. The company office is in Tsim Sha Tsui.", zhQ: "設備送到哪裡？", zhA: "送到報價上的香港地址。公司辦事處在尖沙咀。" },
      { q: "Do you publish prices?", a: "No. Each quote is written for that order.", zhQ: "你們會公開價錢嗎？", zhA: "不會。每張報價按該訂單撰寫。" },
      { q: "How do I start?", a: phone, zhQ: "如何開始？", zhA: "致電或 WhatsApp +852 5428 3764，或電郵 support@vkinternationallimited.com。" },
    ],
    related: ["remote-and-onsite-it-support", "office-supplies-and-furniture"],
  },
  {
    slug: "remote-and-onsite-it-support",
    title: "Remote and onsite IT support",
    zhTitle: "遙距及到場資訊科技支援",
    description: "Remote help and onsite visits for Hong Kong offices, arranged by VK International Limited from Tsim Sha Tsui. Phone +852 5428 3764.",
    zhDescription: "VK International Limited 在尖沙咀安排香港辦公室的遙距支援及到場維修。電話 +852 5428 3764。",
    updated: "2026-12-18",
    intro: "Remote and onsite IT support means a person answers the problem from a desk when that is enough, and comes to the office when it is not. VK International Limited arranges both from Tsim Sha Tsui.",
    zhIntro: "遙距及到場支援，是問題可以在遠處處理時便在遠處處理，需要時才到辦公室。VK International Limited 在尖沙咀安排這兩種工作。",
    audience: "Offices in Kowloon, Hong Kong Island, and the New Territories that want one Hong Kong number for both kinds of help.",
    zhAudience: "九龍、香港島及新界的辦公室，希望遙距和到場都打同一個香港號碼。",
    included: ["A Hong Kong phone and WhatsApp number", "Remote work with the desk or with MSP Professionals in Kishtwar", "An onsite visit when the job needs someone in the room", "Notes of what was done, when you ask for them"],
    zhIncluded: ["香港電話及 WhatsApp", "由尖沙咀辦事處或印度 Kishtwar 的 MSP Professionals 做遙距工作", "需要有人在現場時安排到訪", "你要求時提供已做事項的紀錄"],
    steps: [
      { title: "Call or write", body: "Say what is broken and whether people can still work.", zhTitle: "致電或寫信", zhBody: "說明故障，以及同事能否繼續工作。" },
      { title: "Remote first when it fits", body: "Passwords, software, and some server checks do not need a visit.", zhTitle: "適合時先遙距", zhBody: "密碼、軟件及部分伺服器檢查不必到場。" },
      { title: "Visit when it does not", body: "A failed machine, cabling, or a desk setup is booked from Chevalier House. A response time is not published. It is [CONFIRM].", zhTitle: "不適合時到場", zhBody: "機器故障、佈線或座位設定由 Chevalier House 安排。回應時間未有公布，屬 [CONFIRM]。" },
      { title: "Close the job", body: "We tell you what changed. A contract is optional.", zhTitle: "完成工作", zhBody: "我們說明改了什麼。合約可選擇。" },
    ],
    faqs: [
      { q: "Is remote support done in Hong Kong?", a: "The client desk is in Tsim Sha Tsui. Some remote work is done with MSP Professionals in Kishtwar, India, +91 8716917956.", zhQ: "遙距支援是否在香港進行？", zhA: "客戶由尖沙咀跟進。部分遙距工作與印度 Kishtwar 的 MSP Professionals 一起做，電話 +91 8716917956。" },
      { q: "Which districts do you visit?", a: "Kowloon, Hong Kong Island, and the New Territories.", zhQ: "你們到哪些地區？", zhA: "九龍、香港島及新界。" },
      { q: "Do you support homes as well?", a: "Yes. See home IT support.", zhQ: "你們也支援住家嗎？", zhA: "會。請看住家資訊科技支援。" },
      { q: "Is there a published response time?", a: "No. Any target belongs on your contract and is [CONFIRM] until that contract exists.", zhQ: "有公布的回應時間嗎？", zhA: "沒有。目標應寫在合約上，在合約存在前屬 [CONFIRM]。" },
      { q: "How do I reach you?", a: phone, zhQ: "如何聯絡？", zhA: "致電或 WhatsApp +852 5428 3764，或電郵 support@vkinternationallimited.com。" },
    ],
    related: ["home-it-support", "it-maintenance-contracts"],
  },
  {
    slug: "home-it-support",
    title: "Home IT support",
    zhTitle: "住家資訊科技支援",
    description: "Setup and troubleshooting for home offices in Hong Kong, from VK International Limited in Tsim Sha Tsui. Call +852 5428 3764.",
    zhDescription: "VK International Limited 在尖沙咀為香港住家辦公室做設定及故障排除。致電 +852 5428 3764。",
    updated: "2026-12-18",
    intro: "Home IT support is for a person working from a Hong Kong flat who needs a computer, printer, or home network set up or fixed. It is the same company as the office desk in Tsim Sha Tsui.",
    zhIntro: "住家資訊科技支援，是為在香港住所工作、需要設定或修理電腦、打印機或家居網絡的人。與尖沙咀的辦公室是同一間公司。",
    audience: "Home workers and very small teams who want someone to come to the flat or help by phone.",
    zhAudience: "希望有人到住所或用電話協助的在家工作者及很小的團隊。",
    included: ["Computer and printer setup", "Home Wi-Fi checks", "Help using the machine after it is set up", "A quote before a paid visit"],
    zhIncluded: ["電腦及打印機設定", "家居 Wi-Fi 檢查", "設定後的使用說明", "收費到訪前先報價"],
    steps: [
      { title: "Describe the flat and the problem", body: "Tell us the device and whether you can connect at all.", zhTitle: "說明住所及問題", zhBody: "告訴我們是哪部裝置，以及你能否連線。" },
      { title: "Try remote help", body: "If the computer is online, we start there.", zhTitle: "先試遙距", zhBody: "如果電腦已連線，我們先在遠處處理。" },
      { title: "Book a visit", body: "If someone must come, we agree a window. Travel across Hong Kong is normal. The fee is on the quote, not on this page.", zhTitle: "預約到訪", zhBody: "必須有人到場時，我們先約定時段。在香港各區往來屬正常。費用在報價上，不在本頁。" },
      { title: "Leave it working", body: "We show you how to repeat the simple steps.", zhTitle: "離開前確認可用", zhBody: "我們示範簡單步驟如何自己再做。" },
    ],
    faqs: [
      { q: "Is this the same company as the office support?", a: "Yes. VK International Limited, Tsim Sha Tsui.", zhQ: "是否與辦公室支援同一間公司？", zhA: "是。VK International Limited，尖沙咀。" },
      { q: "Do you sell the computer as well?", a: "We can. That is hardware procurement, quoted separately.", zhQ: "你們也賣電腦嗎？", zhA: "可以。那是硬件採購，另外報價。" },
      { q: "Do you publish a call-out fee?", a: "No. The visit is quoted.", zhQ: "你們公布上門費嗎？", zhA: "不公布。到訪會先報價。" },
      { q: "Can you help with office furniture at home?", a: "Only if it is part of a written job. We do supply furniture for offices.", zhQ: "可以在家協助辦公傢俬嗎？", zhA: "只在書面工作範圍內。我們的傢俬供應以辦公室為主。" },
      { q: "How do I book?", a: phone, zhQ: "如何預約？", zhA: "致電或 WhatsApp +852 5428 3764。" },
    ],
    related: ["remote-and-onsite-it-support", "it-hardware-procurement"],
  },
  {
    slug: "office-it-relocation",
    title: "Office IT relocation",
    zhTitle: "辦公室資訊科技搬遷",
    description: "Label, move, and reconnect office computers and networks in Hong Kong. VK International Limited plans the IT move from Tsim Sha Tsui.",
    zhDescription: "為香港辦公室的電腦及網絡標籤、搬運及重新接駁。VK International Limited 在尖沙咀計劃資訊科技搬遷。",
    updated: "2026-12-18",
    intro: "Office IT relocation is the work of labelling equipment, moving it, and making desks and the network work in the new Hong Kong office. VK International Limited plans that work from Tsim Sha Tsui. The date is agreed before the move.",
    zhIntro: "辦公室資訊科技搬遷，是為設備標籤、搬運，並讓新辦公室的座位及網絡可用。VK International Limited 在尖沙咀計劃這項工作。日期在搬遷前商定。",
    audience: "Companies moving floors or buildings in Hong Kong who need the computers and network ready, not only the furniture.",
    zhAudience: "在香港轉層或轉大廈，並需要電腦及網絡就緒而不只是傢俬的公司。",
    included: ["A list of what moves", "Labels on machines and cables", "Reconnect at the new office", "A note of anything that could not be finished in the window"],
    zhIncluded: ["搬遷清單", "機器及線材標籤", "在新辦公室重新接駁", "時段內未能完成的事項紀錄"],
    steps: [
      { title: "Walk the old and new sites", body: "We need the floor, desk count, and the weekend or night you have. Seat counts on old drafts are [CONFIRM].", zhTitle: "看舊址及新址", zhBody: "我們需要樓層、座位數目，以及你有的週末或夜間。舊稿上的座位數目屬 [CONFIRM]。" },
      { title: "Label", body: "Each machine and important cable gets a label that matches the new desk.", zhTitle: "標籤", zhBody: "每部機器及重要線材都有對應新座位的標籤。" },
      { title: "Move", body: "Equipment moves with the plan. We do not promise a silent weekend unless that is written on the quote.", zhTitle: "搬運", zhBody: "設備按計劃搬運。除非報價寫明，我們不承諾週末完全不停工。" },
      { title: "Reconnect and test", body: "Desks, printers, and the network are tested before we leave.", zhTitle: "重新接駁及測試", zhBody: "離開前測試座位、打印機及網絡。" },
    ],
    faqs: [
      { q: "Do you move the furniture too?", a: "Furniture can be part of a wider office job. The IT move is what this page describes.", zhQ: "你們也搬傢俬嗎？", zhA: "傢俬可以是較大辦公室工作的一部分。本頁說明的是資訊科技搬遷。" },
      { q: "Can the move happen at night or on a weekend?", a: "Often yes, if that window is agreed in writing. It is not an automatic promise.", zhQ: "可以在夜間或週末搬嗎？", zhA: "常常可以，但必須書面同意。這不是自動承諾。" },
      { q: "Do you set up the new network?", a: "Yes when it is in the scope. Read the network guide before the move.", zhQ: "你們會設定新網絡嗎？", zhA: "工作範圍包括時會。搬遷前可看網絡準備指南。" },
      { q: "Which areas?", a: "Hong Kong, including Kowloon, Hong Kong Island, and the New Territories.", zhQ: "哪些地區？", zhA: "香港，包括九龍、香港島及新界。" },
      { q: "How do I book a survey?", a: phone, zhQ: "如何預約視察？", zhA: "致電或 WhatsApp +852 5428 3764。" },
    ],
    related: ["project-outsourcing", "it-hardware-procurement"],
  },
  {
    slug: "it-maintenance-contracts",
    title: "IT maintenance contracts",
    zhTitle: "資訊科技保養合約",
    description: "A written IT maintenance contract for a Hong Kong office: visits, remote help, and what is included. Arranged by VK International Limited.",
    zhDescription: "為香港辦公室撰寫資訊科技保養合約，列明到訪、遙距支援及範圍。由 VK International Limited 安排。",
    updated: "2026-12-18",
    intro: "An IT maintenance contract is a written agreement for ongoing help: what you can call about, how a visit is arranged, and what is not included. VK International Limited writes that for Hong Kong offices. Response targets are [CONFIRM] until they are on your contract.",
    zhIntro: "資訊科技保養合約是持續支援的書面協議：可以致電查詢什麼、如何安排到訪，以及不包括什麼。VK International Limited 為香港辦公室撰寫。回應目標在寫進合約前屬 [CONFIRM]。",
    audience: "Small and mid-size offices that want the same company every month instead of finding someone each time something breaks.",
    zhAudience: "希望每月由同一間公司跟進，而不是每次故障才找人的中小型辦公室。",
    included: ["A written scope", "Remote help and scheduled visits as the contract states", "Hardware cover only if the contract says so", "A named way to reach the desk"],
    zhIncluded: ["書面範圍", "合約寫明的遙距支援及定期到訪", "只有合約寫明才包括硬件", "一個明確的聯絡方法"],
    steps: [
      { title: "List the equipment and the sites", body: "We need to know what exists before we offer a contract.", zhTitle: "列出設備及地點", zhBody: "提出合約前，我們需要知道現有設備。" },
      { title: "Choose what is included", body: "Remote only, visits, or both. Spare parts are not assumed.", zhTitle: "選擇範圍", zhBody: "只遙距、到訪，或兩者。不假設包括零件。" },
      { title: "Write the targets", body: "Any response time must be written. This site does not state one.", zhTitle: "寫下目標", zhBody: "任何回應時間都必須寫明。本網站不列出時間。" },
      { title: "Review it", body: "You read it before it starts. Changes are written.", zhTitle: "審閱", zhBody: "開始前由你閱讀。更改以書面為準。" },
    ],
    faqs: [
      { q: "Is a contract required for a single visit?", a: "No. On-demand support can be quoted as one job.", zhQ: "單次到訪必須簽約嗎？", zhA: "不必。按需要的支援可以作為一項工作報價。" },
      { q: "Do you cover more than one site?", a: "Yes if every site is on the contract.", zhQ: "可以涵蓋多於一個地點嗎？", zhA: "可以，每個地點都要寫在合約上。" },
      { q: "Are spare parts included?", a: "Only when the contract says so.", zhQ: "包括零件嗎？", zhA: "只有合約寫明才包括。" },
      { q: "Who answers the phone?", a: "The Hong Kong desk, +852 5428 3764. Remote work may involve MSP Professionals in India.", zhQ: "誰接聽電話？", zhA: "香港辦事處，+852 5428 3764。遙距工作可能涉及印度的 MSP Professionals。" },
      { q: "Where do I read more?", a: "The guide on choosing a maintenance contract is on the blog.", zhQ: "哪裡可以多看？", zhA: "網誌有一篇關於如何選擇保養合約的文章。" },
    ],
    related: ["remote-and-onsite-it-support", "project-outsourcing"],
  },
  {
    slug: "office-supplies-and-furniture",
    title: "Office supplies and furniture",
    zhTitle: "辦公室用品及傢俬",
    description: "Stationery, toners, and office furniture ordered with IT work from VK International Limited in Tsim Sha Tsui, Hong Kong.",
    zhDescription: "文具、碳粉及辦公傢俬可與資訊科技工作一併向尖沙咀的 VK International Limited 訂購。",
    updated: "2026-12-18",
    intro: "Office supplies and furniture at VK International Limited means stationery, printer toners, and furniture can be ordered with the IT work, so one company handles the desks and the computers. The office is in Tsim Sha Tsui.",
    zhIntro: "VK International Limited 的辦公室用品及傢俬，是指文具、打印機碳粉及傢俬可以與資訊科技工作一起訂。電腦和座位由同一間公司處理。辦事處在尖沙咀。",
    audience: "Offices setting up or restocking who want supplies on the same quote as hardware.",
    zhAudience: "正在設置或補貨，並希望用品與硬件在同一張報價上的辦公室。",
    included: ["Stationery", "Toners and printers when ordered", "Furniture such as desks and chairs when it is on the quote", "Delivery coordinated with the IT job when both are ordered"],
    zhIncluded: ["文具", "有落單時的碳粉及打印機", "報價上的桌椅等傢俬", "與資訊科技工作同時落單時一併安排送貨"],
    steps: [
      { title: "Send the list", body: "Brands, quantities, and the delivery floor.", zhTitle: "送出清單", zhBody: "品牌、數量及送貨樓層。" },
      { title: "Quote", body: "We price that list. There is no catalogue price on this site.", zhTitle: "報價", zhBody: "我們為該清單定價。本網站沒有目錄價錢。" },
      { title: "Deliver", body: "Supplies go to the Hong Kong address you give.", zhTitle: "送達", zhBody: "用品送到你提供的香港地址。" },
      { title: "Match the IT work", body: "If computers are in the same order, we aim to deliver together. The date is on the quote.", zhTitle: "配合資訊科技工作", zhBody: "如果同一張單有電腦，我們盡量一起送達。日期在報價上。" },
    ],
    faqs: [
      { q: "Is this a stationery shop?", a: "No. Supplies are part of the office IT service, not a walk-in shop.", zhQ: "這是文具店嗎？", zhA: "不是。用品是辦公室資訊科技服務的一部分，不是門市。" },
      { q: "Can I order toner only?", a: "Yes. Send the printer model.", zhQ: "可以只訂碳粉嗎？", zhA: "可以。請提供打印機型號。" },
      { q: "Do you design offices?", a: "No. We supply items that are on a quote. Interior design is not a service we describe.", zhQ: "你們做室內設計嗎？", zhA: "不做。我們供應報價上的物品。我們沒有描述室內設計服務。" },
      { q: "Where do you deliver?", a: "Hong Kong addresses agreed on the quote.", zhQ: "送到哪裡？", zhA: "報價同意的香港地址。" },
      { q: "How do I order?", a: phone, zhQ: "如何訂購？", zhA: "致電或 WhatsApp +852 5428 3764。" },
    ],
    related: ["it-hardware-procurement", "office-it-relocation"],
  },
  {
    slug: "project-outsourcing",
    title: "Project outsourcing",
    zhTitle: "項目外判",
    description: "Extra engineers for a defined IT project in Hong Kong, scoped by VK International Limited in Tsim Sha Tsui.",
    zhDescription: "由尖沙咀的 VK International Limited 為香港一項已界定的資訊科技項目安排額外工程人員。",
    updated: "2026-12-18",
    intro: "Project outsourcing means your team keeps the job, and VK International Limited supplies people for a defined piece of it, such as a move, a rollout, or a cutover. The scope and the end date are written down.",
    zhIntro: "項目外判是指工作仍由你的團隊負責，VK International Limited 為其中一段已界定的工作提供人手，例如搬遷、設備更換或切換。範圍及結束日期會寫明。",
    audience: "Internal IT teams in Hong Kong that need more people for one project, not a permanent hire.",
    zhAudience: "香港的內部資訊科技團隊，需要額外人手完成一個項目，而不是長期招聘。",
    included: ["A written scope and end point", "People for that scope", "Handover notes", "A Hong Kong contact"],
    zhIncluded: ["書面範圍及結束點", "該範圍的人手", "交接紀錄", "香港聯絡人"],
    steps: [
      { title: "Describe the project", body: "What is in, what is out, and the date it must finish.", zhTitle: "描述項目", zhBody: "包括什麼、不包括什麼，以及必須完成的日期。" },
      { title: "Agree who decides", body: "Your team remains the owner unless the quote says otherwise.", zhTitle: "同意誰作決定", zhBody: "除非報價另有說明，決定權仍在你的團隊。" },
      { title: "Do the work", body: "We work the agreed window. Remote help can include MSP Professionals.", zhTitle: "進行工作", zhBody: "我們在約定時段工作。遙距協助可以包括 MSP Professionals。" },
      { title: "Hand it back", body: "You get notes of what was changed.", zhTitle: "交還", zhBody: "你會收到已更改事項的紀錄。" },
    ],
    faqs: [
      { q: "Is this staff leasing?", a: "It is a scoped project. Employment terms are [CONFIRM] with counsel. We do not publish them here.", zhQ: "這是人員租借嗎？", zhA: "這是有範圍的項目。僱傭條款須與律師 [CONFIRM]。我們不在這裡刊登。" },
      { q: "Can the work be remote?", a: "Partly. Onsite work in Hong Kong still comes from the Tsim Sha Tsui desk.", zhQ: "工作可以遙距嗎？", zhA: "部分可以。香港的到場工作仍由尖沙咀辦事處安排。" },
      { q: "Do you replace our IT manager?", a: "No. We add capacity for a project.", zhQ: "你們會取代我們的資訊科技經理嗎？", zhA: "不會。我們是為一個項目增加人手。" },
      { q: "What projects fit?", a: "Moves, hardware rollouts, and other jobs with a clear end.", zhQ: "什麼項目適合？", zhA: "搬遷、硬件更換，以及其他有明確結束點的工作。" },
      { q: "How do I ask?", a: phone, zhQ: "如何查詢？", zhA: "致電或 WhatsApp +852 5428 3764。" },
    ],
    related: ["office-it-relocation", "it-maintenance-contracts"],
  },
];

export function getService(slug: string) {
  return serviceDetails.find((item) => item.slug === slug);
}
