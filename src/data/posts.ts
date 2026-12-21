export type PostSection = { heading: string; zhHeading: string; paragraphs: string[]; zhParagraphs: string[] };

export type Post = {
  slug: string;
  title: string;
  zhTitle: string;
  description: string;
  zhDescription: string;
  summary: string;
  zhSummary: string;
  datePublished: string;
  dateModified: string;
  serviceSlug: string;
  sections: PostSection[];
  conclusion: string;
  zhConclusion: string;
};

export const posts: Post[] = [
  {
    slug: "office-it-relocation-checklist-hong-kong",
    title: "Office IT relocation checklist for Hong Kong businesses",
    zhTitle: "香港企業辦公室資訊科技搬遷清單",
    description: "A practical checklist for moving computers, cables, and the network when a Hong Kong office changes floor or building.",
    zhDescription: "香港辦公室轉層或轉大廈時，搬運電腦、線材及網絡的實用清單。",
    summary: "VK International Limited, in Tuen Mun, moves office IT for Hong Kong companies. This checklist is the order of work we ask clients to think through before a move date is fixed. It is not a quote and it does not promise a weekend cutover.",
    zhSummary: "屯門的 VK International Limited 為香港公司搬遷辦公室資訊科技。這份清單是在確定搬遷日期前，我們希望客戶先想清楚的次序。它不是報價，也不承諾週末切換。",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    serviceSlug: "office-it-relocation",
    conclusion: "Write the date, the floor, and the desk count before anyone books a van. Then ask VK International Limited to walk both sites. Call or WhatsApp +852 5428 3764.",
    zhConclusion: "在預約貨車前，先寫下日期、樓層及座位數目，然後請 VK International Limited 視察兩個地點。致電或 WhatsApp +852 5428 3764。",
    sections: [
      {
        heading: "What should you list before the move?",
        zhHeading: "搬遷前應列出什麼？",
        paragraphs: [
          "Start with a list that a stranger could use. Write every computer, printer, switch, firewall, and the internet line. Note which desk each item sits on today and which desk it should sit on after the move. If you do not know the new desk plan, the labels will be guesses.",
          "Add the things people forget: door access cards, the Wi-Fi password sheet, the printer admin password, and the name of the broadband provider. In Hong Kong the building may also need a form before a contractor pulls cable. Ask the management office what they require. We cannot know your building's rule from this page.",
          "Count seats only when you have counted them. Older notes that say a round number are not a plan. If a figure is still a guess, mark it as unknown rather than letting it drive the timetable.",
        ],
        zhParagraphs: [
          "先寫一份陌生人也能用的清單：每部電腦、打印機、交換器、防火牆及寬頻線路。註明今天在哪個座位，搬遷後應在哪個座位。如果新座位圖還沒有，標籤只會是估計。",
          "加上容易忘記的東西：門禁卡、Wi-Fi 密碼、打印機管理員密碼，以及寬頻供應商名稱。香港的大廈在承辦商拉線前可能要表格。請向管理處查詢。我們不能從這一頁知道你大廈的規則。",
          "座位數目要數過才算。舊筆記上的整數不是計劃。如果數字仍是估計，就標明未知，不要用它來定時間表。",
        ],
      },
      {
        heading: "How should equipment be labelled?",
        zhHeading: "設備應如何標籤？",
        paragraphs: [
          "Use one label that matches the new desk name. Put the same mark on the machine, the power lead, and the network lead if that lead must move with the machine. A second label on the monitor helps when the monitor and the computer travel separately.",
          "Do not rely on memory for which port on the switch belongs to which desk. Photograph the patch panel and the switch before anyone unplugs it. Those photos are the map if a label falls off in the lift.",
          "Keep a paper copy of the list in the box that travels with the switches. A laptop that stays with one person is not a backup if that person is in another vehicle.",
        ],
        zhParagraphs: [
          "用一個與新座位名稱相同的標籤。如果電源線及網路線要跟機器走，就貼上同一標記。顯示屏和電腦分開運時，顯示屏上的第二個標籤會有幫助。",
          "不要靠記憶記哪個交換器端口屬哪個座位。在拔線前拍攝配線架及交換器。標籤在電梯脫落時，照片就是地圖。",
          "把清單的紙本放在與交換器一起的箱裡。留在某人手提電腦裡的檔案，如果那人在另一輛車，就不是備份。",
        ],
      },
      {
        heading: "What should happen to the network?",
        zhHeading: "網絡應怎樣處理？",
        paragraphs: [
          "Decide whether the new office already has data points. If it does not, cabling is a separate job and it has to finish before the computers are useful. Book that before you book the move of the machines.",
          "Ask the internet provider how long a line move or a new line takes. That answer is theirs, not ours, and it often sets the real date. Do not announce a staff return date until the line is ordered.",
          "Write down which services must work on the first morning: email, the shared drive, the door phone, and the printer. Anything else can wait if the window is short. Saying everything is critical makes the first morning slower.",
        ],
        zhParagraphs: [
          "先決定新辦公室是否已有數據點。如果沒有，佈線是另一項工作，而且要在電腦有用之前完成。先預約佈線，再預約搬機器。",
          "向寬頻供應商查詢搬線或新線要多久。答案是他們的，不是我們的，而且常常決定真正的日期。線路未訂前，不要公布員工返回的日子。",
          "寫下第一個早上必須可用的服務：電郵、共用磁碟、門口對講及打印機。時段短的話，其餘可以等。把所有東西都說成關鍵，第一個早上會更慢。",
        ],
      },
      {
        heading: "How do you choose the move window?",
        zhHeading: "如何選擇搬遷時段？",
        paragraphs: [
          "A night or a weekend is possible when both buildings allow access and the team has agreed the hours in writing. It is not the default. Some buildings in Tsim Sha Tsui, Kowloon, and on Hong Kong Island restrict loading hours. Check both ends.",
          "Leave time after the last computer is plugged in for a test, not only for the van. A move that fills the whole window has no time to fix a dead port.",
          "Tell staff what they must take home and what must stay. Laptops that go home the night before are easy to lose from the list.",
        ],
        zhParagraphs: [
          "兩座大廈都允許進入，而且團隊已書面同意時間時，夜間或週末是可以的。這不是預設。尖沙咀、九龍及香港島有些大廈限制上落貨時間。兩端都要查。",
          "最後一部電腦插上後，要留時間測試，不只留給貨車。時段被搬運填滿，就沒有時間修一個壞端口。",
          "告訴員工什麼必須帶回家，什麼必須留下。前一晚帶回家的手提電腦很容易從清單消失。",
        ],
      },
      {
        heading: "What should you check on the first morning?",
        zhHeading: "第一個早上應檢查什麼？",
        paragraphs: [
          "Walk the desks in the same order as the label list. Check power, network, and the printer. Write down what failed instead of fixing it from memory only.",
          "Test one outside call and one outside website, so you know the internet line is the office line and not a phone hotspot someone left on.",
          "Keep the old site's keys and access until the new site has been used for a working day. A missing switch is easier to fetch if you can still enter the old room.",
        ],
        zhParagraphs: [
          "按標籤清單的次序巡座位。檢查電源、網絡及打印機。寫下失敗的項目，不要只靠記憶修理。",
          "測試一次對外通話及一次對外網站，確認寬頻是辦公室的線路，而不是某人留下的手機熱點。",
          "新址用了一個工作天之前，保留舊址的鑰匙及門禁。如果仍能進入舊房間，遺漏的交換器較容易取回。",
        ],
      },
    ],
  },
  {
    slug: "choose-it-maintenance-contract-small-business",
    title: "How to choose an IT maintenance contract for a small business",
    zhTitle: "小型企業如何選擇資訊科技保養合約",
    description: "What a small Hong Kong office should read on an IT maintenance contract before signing, without invented prices or response times.",
    zhDescription: "香港小型辦公室在簽署資訊科技保養合約前應閱讀的內容。沒有虛構價錢或回應時間。",
    summary: "A maintenance contract is worth signing when it says, in plain words, what VK International Limited will do each month and what it will not do. A contract that only says 'full support' is not a plan.",
    zhSummary: "保養合約值得簽，是當它用白話寫明 VK International Limited 每月做什麼、不做什麼。「全面支援」四個字不是計劃。",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    serviceSlug: "it-maintenance-contracts",
    conclusion: "Ask for the scope in writing before you compare anyone. The Hong Kong desk is +852 5428 3764, at Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong.",
    zhConclusion: "比較任何公司之前，先要書面範圍。香港辦事處電話 +852 5428 3764，地址是屯門 Kin Wing Commercial Building 212 室。",
    sections: [
      {
        heading: "What should the contract name?",
        zhHeading: "合約應寫明什麼？",
        paragraphs: [
          "Name the sites. A shop in Kowloon and a room on Hong Kong Island are two sites. If only one address is written, the other is not covered.",
          "Name the equipment in a schedule, or say clearly that the contract covers whatever is in the office on the start date, plus later items only after they are added. New laptops do not join a contract by themselves.",
          "Name the people who may call. A contract that anyone in the building can use becomes a queue you did not plan.",
        ],
        zhParagraphs: [
          "寫明地點。九龍一間店和香港島一個房間是兩個地點。如果只寫一個地址，另一個不在範圍內。",
          "用附表列出設備，或清楚寫合約涵蓋開始當日辦公室內的設備，其後的項目要加入才算。新手提電腦不會自動加入合約。",
          "寫明誰可以致電。大廈裡任何人都能用的合約，會變成你沒有計劃的輪候。",
        ],
      },
      {
        heading: "What is the difference between remote help and a visit?",
        zhHeading: "遙距協助和到訪有何分別？",
        paragraphs: [
          "Remote help is for a machine that is on and reachable. A visit is for a machine that is off, for cable, or for a person who cannot follow a phone instruction. The contract should say which of these is included.",
          "VK International Limited can do remote work from Tuen Mun and with MSP Professionals in Kishtwar, India. Onsite work in Hong Kong is arranged from Kin Wing Commercial Building, Tuen Mun. The contract should say that, so nobody expects a different company to appear.",
          "Do not accept a response time that is not written. This website does not publish one, because a promise that is not on your paper is not a promise.",
        ],
        zhParagraphs: [
          "遙距協助用於已開機且可以連到的機器。到訪用於已關機的機器、線材，或無法跟從電話指示的人。合約應寫明包括哪一種。",
          "VK International Limited 可以在屯門及與印度 Kishtwar 的 MSP Professionals 做遙距工作。香港的到場工作由 Kin Wing Commercial Building 安排。合約應寫明這點，以免有人預期另一間公司出現。",
          "不要接受沒有寫下的回應時間。本網站不刊登回應時間，因為不在你文件上的承諾並不是承諾。",
        ],
      },
      {
        heading: "What should be outside the fee?",
        zhHeading: "什麼應在費用以外？",
        paragraphs: [
          "Parts, new software licences, and a full office move are usually separate. If the contract is silent, ask. Silence is how a small business gets a second invoice it did not expect.",
          "After-hours work should say what 'after hours' means. Opening hours for the Tuen Mun desk are [CONFIRM]. Do not treat a guess on a website as the clock in the contract.",
          "A project such as replacing every computer is not maintenance. Put it on its own quote.",
        ],
        zhParagraphs: [
          "零件、新軟件許可及整個辦公室搬遷通常分開。合約沒寫就要問。沉默是小型企業收到意料之外第二張發票的原因。",
          "非辦公時間的工作應說明「非辦公時間」是什麼。屯門辦事處的辦公時間屬 [CONFIRM]。不要把網站上的估計當成合約裡的時鐘。",
          "更換所有電腦這類項目不是保養。應另外報價。",
        ],
      },
      {
        heading: "How do you compare two contracts?",
        zhHeading: "如何比較兩份合約？",
        paragraphs: [
          "Compare the list of included work, not the adjective in the title. 'Premium' and 'essential' mean nothing until the lines under them are the same sort of lines.",
          "Compare how you end the contract and how much notice you give. A small office should be able to leave after a written notice. The number of months is for the paper, not for this article.",
          "Compare who owns the admin passwords at the end. They should be yours.",
        ],
        zhParagraphs: [
          "比較包括的工作清單，不要比較標題上的形容詞。在下面的句子屬於同一類之前，「高級」和「基本」沒有意義。",
          "比較如何結束合約，以及要給多少通知。小型辦公室應可以在書面通知後離開。月數屬文件上的事，不屬這篇文章。",
          "比較結束時管理員密碼屬誰。它們應屬於你。",
        ],
      },
      {
        heading: "What should you keep in a folder?",
        zhHeading: "文件夾應保存什麼？",
        paragraphs: [
          "Keep the signed scope, the equipment list, and the numbers you actually call. When a new manager starts, that folder is the contract. A slide from a sales meeting is not.",
          "Once a quarter, read the equipment list against the room. Machines that left the office should leave the contract. Machines that arrived should be added if you want them covered.",
          "If something failed and the contract did not cover it, change the contract. Do not rely on a verbal exception the next time.",
          "Bring the folder to the first meeting with VK International Limited. We can only quote what we can see: the sites, the equipment, and the hours you actually need someone. A tidy folder makes that conversation short. A missing equipment list makes it a survey, and the survey should be agreed before anyone pretends the contract has already started.",
        ],
        zhParagraphs: [
          "保存已簽範圍、設備清單，以及你真正致電的號碼。新經理上任時，那份文件夾就是合約。銷售會議的投影片不是。",
          "每季把設備清單對着房間看一次。離開辦公室的機器應離開合約。新到的機器如果你希望受保，就應加入。",
          "如果某事失敗而合約沒有涵蓋，就改合約。不要指望下次的口頭例外。",
        ],
      },
    ],
  },
  {
    slug: "remote-vs-onsite-it-support",
    title: "Remote vs onsite IT support: what's the difference",
    zhTitle: "遙距與到場資訊科技支援有何分別",
    description: "When a Hong Kong office can be helped by phone or remote access, and when someone needs to come to the building.",
    zhDescription: "香港辦公室何時可以用電話或遙距處理，何時需要有人到大廈。",
    summary: "Remote support fixes a problem without a person in the room. Onsite support is a visit. VK International Limited does both from Tuen Mun. The right one is the one that can actually finish the job.",
    zhSummary: "遙距支援是房間裡沒有人也能處理問題。到場支援是一次探訪。VK International Limited 在屯門兩樣都做。正確的一種，是真正能完成工作的那一種。",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    serviceSlug: "remote-and-onsite-it-support",
    conclusion: "Describe the symptom and whether the computer is online. The desk will say whether a visit is needed. Phone +852 5428 3764.",
    zhConclusion: "說明症狀，以及電腦是否在線。辦事處會說明是否需要到訪。電話 +852 5428 3764。",
    sections: [
      {
        heading: "What is remote IT support?",
        zhHeading: "什麼是遙距資訊科技支援？",
        paragraphs: [
          "Remote support is help given by phone, email, or a screen share while the computer is on the network. It suits a password, a mail profile, a printer queue, and some checks on a server that is already reachable.",
          "For VK International Limited the client still talks to the Hong Kong number. Some of the remote work is done with the associate, MSP Professionals, in Kishtwar, Jammu and Kashmir. Their phone is +91 8716917956. They are not a second Hong Kong office.",
          "Remote support fails when the computer is off, the internet is down in the whole office, or the person cannot click what you describe. Those are not remote jobs.",
        ],
        zhParagraphs: [
          "遙距支援是電腦在網絡上時，用電話、電郵或畫面分享提供的協助。它適合密碼、郵件設定、打印機佇列，以及對已經可以連到的伺服器做一些檢查。",
          "對 VK International Limited 來說，客戶仍打香港號碼。部分遙距工作與印度查謨和克什米爾 Kishtwar 的伙伴 MSP Professionals 一起做。他們的電話是 +91 8716917956。他們不是第二個香港辦事處。",
          "電腦已關閉、整個辦公室沒有網絡，或對方無法按你描述去點擊時，遙距支援會失敗。那些不是遙距工作。",
        ],
      },
      {
        heading: "What is onsite IT support?",
        zhHeading: "什麼是到場資訊科技支援？",
        paragraphs: [
          "Onsite support means someone comes to the office or the home. Typical jobs are a dead machine, a loose cable, a new desk, or a person who needs the steps shown on their own screen.",
          "Visits are arranged from Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong. The areas are Kowloon, Hong Kong Island, and the New Territories. A visit still needs a time window. We do not publish a same-day rule.",
          "A visit costs what the quote says. This page has no price, because the price depends on the job.",
        ],
        zhParagraphs: [
          "到場支援是有人到辦公室或住所。典型工作是壞機、鬆脫的線、新座位，或需要在自己畫面上看步驟的人。",
          "到訪由屯門 Kin Wing Commercial Building 212 室安排。地區是九龍、香港島及新界。到訪仍需要時段。我們不刊登即日規則。",
          "到訪的費用以報價為準。本頁沒有價錢，因為價錢視工作而定。",
        ],
      },
      {
        heading: "How do you choose?",
        zhHeading: "如何選擇？",
        paragraphs: [
          "If one person cannot print and everyone else can, start remote. If nobody can reach the internet, someone usually has to look at the router and the line.",
          "If the job is a move or a rollout of many computers, book it as a project. Do not feed it through the helpdesk one ticket at a time.",
          "Home workers can use the same choice. A home visit is home IT support. It is still this company.",
        ],
        zhParagraphs: [
          "如果只有一個人不能打印，其他人可以，就先遙距。如果沒有人能上網，通常要有人看路由器及線路。",
          "如果工作是搬遷或大批電腦更換，就當項目預約。不要一張一張工單塞進求助台。",
          "在家工作的人可以用同一選擇。住所到訪是住家資訊科技支援。仍是這間公司。",
        ],
      },
      {
        heading: "What should you say on the first call?",
        zhHeading: "第一次致電應說什麼？",
        paragraphs: [
          "Say what you expected to happen, what happened instead, and whether it is one desk or every desk. Say the district. A building in Tsim Sha Tsui is a different journey from one in the New Territories.",
          "Say if you have already restarted the device. It saves the first five minutes.",
          "Say if a deadline exists, such as a shop opening. We can then say whether the window is realistic. We will not invent a time we cannot keep.",
        ],
        zhParagraphs: [
          "說明你預期發生什麼、實際發生什麼，以及是一個座位還是所有座位。說明地區。尖沙咀一座大廈和新界一座大廈，路程不同。",
          "說明你是否已經重新啟動裝置。這可省去最初幾分鐘。",
          "說明是否有期限，例如商店開門。我們然後可以說時段是否現實。我們不會編造做不到的時間。",
        ],
      },
      {
        heading: "What does a contract change?",
        zhHeading: "合約改變什麼？",
        paragraphs: [
          "Without a contract, each job is quoted. With a contract, the included remote work and visits are already described. The choice between remote and onsite does not disappear. The contract only says who pays for which.",
          "Read the maintenance guide if you are about to sign. The difference between remote and onsite should be a heading in that paper, not a surprise on the day.",
          "Keep one number for both. For this company that number is +852 5428 3764.",
          "If you are unsure, start with the phone call and let the desk choose. Guessing wrong and booking a visit for a password wastes the window someone else needed for a dead switch. Guessing the other way, and waiting on remote help while the office has no internet, wastes the morning. The address for the company is still Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong, even when the person who helps you first is not standing in that room.",
        ],
        zhParagraphs: [
          "沒有合約時，每項工作單獨報價。有合約時，已包括的遙距工作及到訪已寫明。遙距與到場的選擇不會消失。合約只說明哪一種由誰支付。",
          "如果你快要簽約，請看保養指南。遙距與到場的分別應是文件裡的標題，而不是當天的意外。",
          "兩種支援用同一個號碼。這間公司的號碼是 +852 5428 3764。",
        ],
      },
    ],
  },
  {
    slug: "checks-before-buying-business-laptops-servers",
    title: "What to check before buying business laptops and servers",
    zhTitle: "購買商用手提電腦及伺服器前要檢查什麼",
    description: "Checks a Hong Kong office should make before ordering laptops or a server, written without prices or invented specifications.",
    zhDescription: "香港辦公室在訂購手提電腦或伺服器前應做的檢查。沒有價錢或虛構規格。",
    summary: "Buy the machine that matches the work and the warranty you can actually use in Hong Kong. VK International Limited can quote and deliver the hardware. The checks below are the questions we ask before that quote.",
    zhSummary: "買適合工作、而且在香港用得到保養的機器。VK International Limited 可以報價及送達硬件。以下是報價前我們會問的問題。",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    serviceSlug: "it-hardware-procurement",
    conclusion: "Send the seat count, the jobs those seats do, and the date you need them. We will quote. We will not invent a discount on this page.",
    zhConclusion: "送上座位數目、這些座位做什麼工作，以及你需要它們的日期。我們會報價。我們不會在本頁編造折扣。",
    sections: [
      {
        heading: "Who will use the laptop, and for what?",
        zhHeading: "誰用手提電腦，用來做什麼？",
        paragraphs: [
          "A person who writes and attends video calls does not need the same machine as a person who keeps many large files open. Write the job, not the adjective 'fast'.",
          "Note docking, a second screen, and whether the laptop leaves the office. A machine that travels every day needs a different warranty conversation from one that stays on a desk in Tsim Sha Tsui.",
          "If you already own a brand, staying with it is often simpler for spares and for the image you already use. Say so on the brief.",
        ],
        zhParagraphs: [
          "寫文件和開視像會議的人，不需要與同時打開很多大檔案的人同一部機器。寫工作，不要寫「快」。",
          "註明擴充底座、第二個屏幕，以及手提電腦是否離開辦公室。每天帶出街的機器，與留在尖沙咀桌上的機器，保養的討論不同。",
          "如果你已有一個品牌，繼續用它通常對零件及你已有的安裝映像較簡單。請在要求裡說明。",
        ],
      },
      {
        heading: "What must the warranty cover in Hong Kong?",
        zhHeading: "保養在香港必須涵蓋什麼？",
        paragraphs: [
          "Ask where a failed machine is repaired and how it gets there. A warranty that requires you to ship the laptop out of Hong Kong is a different offer from one that is handled locally. The vendor's terms decide this, and they belong on the quote.",
          "Ask how long the warranty lasts and whether it includes accidental damage. Those are different products. This article does not name a number of years, because that number changes by model.",
          "Keep the serial numbers. A warranty you cannot match to a machine is a PDF in a drawer.",
        ],
        zhParagraphs: [
          "問故障機器在哪裡修理、如何送去。要求你把手提電腦寄出香港的保養，與在本地處理的保養是不同的方案。這由供應商條款決定，並應寫在報價上。",
          "問保養為期多久，以及是否包括意外損壞。那是不同的產品。本文不寫年數，因為年數隨型號改變。",
          "保存序號。無法對應機器的保養，只是抽屜裡的 PDF。",
        ],
      },
      {
        heading: "What should you decide before a server?",
        zhHeading: "伺服器之前應決定什麼？",
        paragraphs: [
          "Decide what the server is for: files, an application, or a backup of something that already lives elsewhere. A server with no purpose becomes a noisy box in a cupboard.",
          "Decide where it will sit. It needs power, ventilation, and a place that is not a corridor. In a small Hong Kong office that place is often the real constraint, not the brand of the server.",
          "Decide who can restore a backup. Buying the server without a restore test is a purchase of hardware, not of safety. Ask us to include the test if you want it in the job.",
        ],
        zhParagraphs: [
          "決定伺服器用來做什麼：檔案、一個應用程式，或已存放在別處的東西的備份。沒有用途的伺服器會變成櫃裡一部嘈雜的箱子。",
          "決定它放在哪裡。它需要電源、通風，以及不是走廊的位置。在香港小型辦公室，位置常常才是真正的限制，不是伺服器的品牌。",
          "決定誰能還原備份。買了伺服器卻沒有還原測試，買的是硬件，不是安全。如果你希望測試在工作範圍內，請告訴我們。",
        ],
      },
      {
        heading: "What belongs on the quote?",
        zhHeading: "報價上應有什麼？",
        paragraphs: [
          "The model, the warranty, the lead time, and whether imaging and a desk setup are included. A price without those lines is not comparable with another price.",
          "Delivery address and floor. Kin Wing Commercial Building is our office, not your delivery address, unless you are collecting from us and that is what we agreed.",
          "What is not included: monitors, bags, and a move of the old machines. Add them or leave them off on purpose.",
        ],
        zhParagraphs: [
          "型號、保養、交貨時間，以及是否包括安裝映像及座位設定。沒有這些行的價錢，無法與另一個價錢比較。",
          "送貨地址及樓層。Kin Wing Commercial Building 是我們的辦事處，不是你的送貨地址，除非我們同意你來取。",
          "不包括什麼：顯示屏、電腦袋，以及舊機器的搬運。有意加入，或有意不包括。",
        ],
      },
      {
        heading: "What should you do with the old machines?",
        zhHeading: "舊機器應怎樣處理？",
        paragraphs: [
          "Wipe them or remove the disks before they leave the office. A cupboard of old laptops is a cupboard of old files.",
          "Do not throw batteries in ordinary rubbish. Ask the building how electronics are collected. The rule is the building's.",
          "If some old machines are staying as spares, label them as spares so they are not mistaken for machines in use.",
          "Ask for the quote to name the delivery floor and whether someone will unpack the boxes. A pallet in a Hong Kong loading bay is not a finished desk. If imaging is included, say which software must already be there on day one and which can wait. Leaving that unsaid is how a correct laptop still feels like the wrong order.",
        ],
        zhParagraphs: [
          "舊機器離開辦公室前，清除資料或取出磁碟。一櫃舊手提電腦就是一櫃舊檔案。",
          "不要把電池丟進普通垃圾。向大廈查詢電子產品如何回收。規則屬大廈。",
          "如果部分舊機器留作後備，就標明後備，以免被當成使用中的機器。",
        ],
      },
    ],
  },
  {
    slug: "prepare-office-network-before-a-move",
    title: "How to prepare your office network before a move",
    zhTitle: "搬遷前如何準備辦公室網絡",
    description: "How a Hong Kong office can prepare internet, Wi-Fi, and cabling before the computers arrive at the new floor.",
    zhDescription: "香港辦公室在電腦到達新樓層前，如何準備互聯網、Wi-Fi 及佈線。",
    summary: "The network has to exist before the computers are useful. This is the preparation VK International Limited asks for before an office IT move in Hong Kong. Lead times belong to your internet provider and your building.",
    zhSummary: "網絡要先存在，電腦才有用。這是 VK International Limited 在香港辦公室資訊科技搬遷前會要求的準備。交貨時間屬你的寬頻供應商及你的大廈。",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    serviceSlug: "office-it-relocation",
    conclusion: "Order the line, confirm the data points, and then book the move. If you want us to do the network work, say so when you call +852 5428 3764.",
    zhConclusion: "先訂線路，確認數據點，然後才預約搬遷。如果你希望我們做網絡工作，致電 +852 5428 3764 時說明。",
    sections: [
      {
        heading: "Does the new office already have data points?",
        zhHeading: "新辦公室是否已有數據點？",
        paragraphs: [
          "Walk the new floor and count the points on the wall, not the points you hope will be there. A previous tenant's points may be in the wrong rooms.",
          "If there are none, cabling is a project of its own. It needs access from the building management, and it should finish before move day. Doing it on the same morning as the furniture is how desks sit with no network.",
          "Photograph the comms room, or the cupboard that will be the comms room. Note power sockets. A switch without a socket is a switch on the floor.",
        ],
        zhParagraphs: [
          "走一次新樓層，數牆上的數據點，而不是你希望會有的點。前租戶的點可能在錯誤的房間。",
          "如果沒有，佈線是獨立項目。它需要大廈管理處允許進入，並應在搬遷日前完成。與傢俬同一早上做，座位就會沒有網絡。",
          "拍攝機房，或將會成為機房的櫃。註明電源插座。沒有插座的交換器只是地上的交換器。",
        ],
      },
      {
        heading: "When should you order the internet line?",
        zhHeading: "應何時訂互聯網線路？",
        paragraphs: [
          "Order it as soon as the lease is signed, or as soon as the provider will accept the order. Their installation date is often later than the day you get the keys. We cannot change their calendar.",
          "Ask whether the line is a new install or a transfer, and whether a technician from the provider must be on site. Put that person on the same list as our visit if both are required.",
          "Write down the account name and the circuit reference. On the morning of the move, that reference is what the provider will ask for.",
        ],
        zhParagraphs: [
          "租約簽署後，或供應商接受訂單後，就盡快訂線。他們的安裝日期常常遲過你拿到鎖匙的日子。我們不能改他們的日曆。",
          "問線路是新安裝還是轉移，以及供應商的技術員是否必須到場。如果兩邊都需要，把那人與我們的到訪放在同一張清單。",
          "寫下帳戶名稱及線路編號。搬遷當天早上，供應商會問這個編號。",
        ],
      },
      {
        heading: "How should Wi-Fi be planned?",
        zhHeading: "應如何計劃 Wi-Fi？",
        paragraphs: [
          "Wi-Fi is for laptops and phones. Desktops and the printer should be on cable if the points exist. A small office that runs everything on Wi-Fi will feel fine until the day of a meeting.",
          "The number of access points depends on walls and on the shape of the floor. A long office in a Hong Kong commercial building often needs more than one. We will not guess a number without seeing the floor.",
          "Change the Wi-Fi password when you leave the old office, and use a new one in the new office. Write it down for staff on the first morning.",
        ],
        zhParagraphs: [
          "Wi-Fi 用於手提電腦及電話。如果有數據點，桌面電腦及打印機應用網線。全部靠 Wi-Fi 的小型辦公室，在開會那天之前都會覺得沒問題。",
          "熱點數目視牆壁及樓層形狀而定。香港商業大廈裡狹長的辦公室常常需要多於一個。未看樓層前我們不會猜數字。",
          "離開舊辦公室時更改 Wi-Fi 密碼，新辦公室用新密碼。第一個早上寫給員工。",
        ],
      },
      {
        heading: "What should you record from the old network?",
        zhHeading: "應從舊網絡記錄什麼？",
        paragraphs: [
          "Export or photograph the settings you will need: the internet login if there is one, the printer addresses, and any port forwards you actually use. Do not copy settings you do not understand onto the new firewall for the sake of completeness.",
          "List the websites and VPNs staff use. If a VPN certificate sits on one laptop only, that laptop is now part of the network plan.",
          "If a server is moving, read the hardware article as well. Power and a place to sit matter as much as the configuration file.",
        ],
        zhParagraphs: [
          "匯出或拍下你需要的設定：互聯網登入（如果有）、打印機地址，以及你真正使用的端口轉發。不要為了完整而把你不明白的設定抄到新防火牆。",
          "列出員工使用的網站及 VPN。如果 VPN 證書只在一部手提電腦上，那部電腦就成為網絡計劃的一部分。",
          "如果伺服器要搬，請同時看硬件文章。電源及放置位置與設定檔一樣重要。",
        ],
      },
      {
        heading: "What is a sensible order of work?",
        zhHeading: "合理的工作次序是什麼？",
        paragraphs: [
          "First the line, then the cabling, then the network equipment, then the desks. Reversing that order means staff arrive to a floor that looks finished and does not work.",
          "Test with one laptop before you unpack twenty. One working desk proves the line and the switch. Twenty waiting desks prove nothing.",
          "Agree this order in the relocation scope. The checklist for the rest of the move is the office relocation guide.",
          "Write the order into the same note as the desk labels. The person who meets the broadband technician may not be the person who labelled the patch panel. A shared note, left in the comms cupboard, is more useful than a message thread that only one phone can open on the day.",
        ],
        zhParagraphs: [
          "先是線路，然後佈線，然後網絡設備，然後座位。次序反轉，員工會到達一個看起來完成但無法工作的樓層。",
          "打開二十部之前，先用一部手提電腦測試。一個可用的座位證明線路及交換器。二十個等待的座位證明不了什麼。",
          "在搬遷範圍裡同意這次序。其餘搬遷清單在辦公室搬遷指南。",
        ],
      },
    ],
  },
  {
    slug: "signs-your-business-needs-managed-it-support",
    title: "Signs your business needs managed IT support",
    zhTitle: "企業需要託管資訊科技支援的跡象",
    description: "Plain signs that a Hong Kong office has outgrown ad-hoc IT help and should look at a maintenance contract.",
    zhDescription: "香港辦公室已不適合臨時找人，而應考慮保養合約的明顯跡象。",
    summary: "Managed IT support here means a written contract with VK International Limited, not a product name. These are signs that ad-hoc calls are costing more attention than a contract would. They are not a score, and they are not a statistic.",
    zhSummary: "這裡的託管資訊科技支援，是指與 VK International Limited 的書面合約，不是一個產品名稱。這些跡象表示臨時致電所花的注意力，可能多過一份合約。它們不是評分，也不是統計。",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    serviceSlug: "it-maintenance-contracts",
    conclusion: "If several of these are true, ask for a contract conversation. If none are true, call us when something breaks. Either way the number is +852 5428 3764.",
    zhConclusion: "如果其中幾項屬實，就談合約。如果都不屬實，壞了再致電。兩種情況的號碼都是 +852 5428 3764。",
    sections: [
      {
        heading: "Are the same problems coming back?",
        zhHeading: "同樣的問題是否重複出現？",
        paragraphs: [
          "A printer that is fixed every Monday, or a Wi-Fi drop that everyone has learned to live with, is a pattern. A one-off visit does not change a pattern. A contract can include a scheduled look at that printer or that Wi-Fi, if you write it in.",
          "Write the pattern down for a month. You do not need software to do that. A note on paper is enough to show whether you are guessing.",
          "If the pattern is a person who needs the same lesson, the fix may be ten minutes of training, not a contract. Say which it is.",
        ],
        zhParagraphs: [
          "每星期一都要修的打印機，或大家已習慣的 Wi-Fi 中斷，是一種模式。單次到訪不會改變模式。如果寫進合約，合約可以包括定期看那部打印機或那個 Wi-Fi。",
          "用一個月把模式寫下來。不必用軟件。一張紙就足以顯示你是否在估計。",
          "如果模式是同一個人需要同一課，解決方法可能是十分鐘指導，而不是合約。請說明是哪一種。",
        ],
      },
      {
        heading: "Does the only person who knows the passwords ever go on leave?",
        zhHeading: "唯一知道密碼的人會放假嗎？",
        paragraphs: [
          "If the mail, the Wi-Fi, and the firewall passwords live in one person's head, the office stops when that person is out. A support company should hold a copy only if you ask, and you should hold the master.",
          "This is the most common reason a small office in Hong Kong calls us after a resignation. It is cheaper in attention to write the passwords down this week.",
          "A contract does not replace that list. It gives you someone else who can use the list when you say so.",
        ],
        zhParagraphs: [
          "如果電郵、Wi-Fi 及防火牆密碼只在一個人腦裡，那人外出時辦公室就停下來。只有在你要求時，支援公司才應保存副本，而主本應由你保存。",
          "這是香港小型辦公室在有人辭職後致電我們最常見的原因。這個星期把密碼寫下來，所花的注意力較少。",
          "合約不能取代那份清單。它是在你同意時，有另一個人可以使用清單。",
        ],
      },
      {
        heading: "Are you opening a second site?",
        zhHeading: "你是否正開設第二個地點？",
        paragraphs: [
          "A second shop or a second room, in Kowloon or elsewhere in Hong Kong, doubles the chances that something fails while you are at the other place. One written scope for both addresses is clearer than two informal arrangements.",
          "The scope should say whether both sites get visits or only one does. Remote help can cover both. Onsite help cannot be in two buildings at once.",
          "MSP Professionals can take remote work with the Hong Kong desk. They do not replace a visit in Hong Kong.",
        ],
        zhParagraphs: [
          "第二間店或第二個房間，無論在九龍或香港其他地方，都會增加你在另一處時有東西故障的機會。兩個地址一份書面範圍，比兩套非正式安排清楚。",
          "範圍應說明兩個地點是否都有到訪，或只有一個。遙距協助可以覆蓋兩邊。到場協助不能同時在兩座大廈。",
          "MSP Professionals 可以與香港辦事處一起做遙距工作。他們不能取代香港的到訪。",
        ],
      },
      {
        heading: "Are projects being done as emergencies?",
        zhHeading: "項目是否被當成緊急事故來做？",
        paragraphs: [
          "Replacing ten laptops, moving office, or adding a server should be a dated project. If those jobs only start when something has already failed, you are using the helpdesk as a project team.",
          "Project outsourcing and a maintenance contract are different. One ends. The other continues. Use the one that matches the job.",
          "A move still needs the relocation checklist. A contract does not move the office by itself.",
        ],
        zhParagraphs: [
          "更換十部手提電腦、搬辦公室或加一部伺服器，應是有日期的項目。如果這些工作只在已經故障時才開始，你是把求助台當成項目團隊。",
          "項目外判和保養合約不同。一個會結束，另一個會持續。用配合工作的那一種。",
          "搬遷仍需要搬遷清單。合約本身不會搬辦公室。",
        ],
      },
      {
        heading: "What is not a good reason?",
        zhHeading: "什麼不是好的理由？",
        paragraphs: [
          "A sales claim about uptime, a star rating, or a client count is not a reason. We do not publish those figures because we have not put confirmed figures on this site.",
          "Fear of a threat you cannot describe is not a reason. If you have a real incident, say what happened and we will say whether it is in scope.",
          "Choose a contract because the list of work matches your month. Decline it if you call twice a year and you are content to keep doing that.",
          "If you do want the conversation, say how many sites you have and who is allowed to call. Those two facts decide the shape of the paper more than any package name. VK International Limited will write a scope from the Tuen Mun desk. It will not include a rating, a client count, or a response time unless that time is one you have both agreed to put in writing.",
        ],
        zhParagraphs: [
          "關於正常運作時間、星級或客戶數目的銷售說法不是理由。我們不刊登這些數字，因為本網站沒有已確認的數字。",
          "對你無法描述的威脅感到擔心，不是理由。如果你有真實事件，說明發生了什麼，我們會說是否在範圍內。",
          "因為工作清單符合你的一個月而選合約。如果你一年只打兩次電話，而且願意繼續這樣，就不必簽。",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((item) => item.slug === slug);
}
