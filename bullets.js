'use strict';

// 136 curated cross-disciplinary mental models, system paradoxes, and cognitive biases.
// Original concise notes in Traditional Chinese (zh) and English (en) with curated Google search queries.
const MENTAL_BULLETS = [
  // --- SYSTEMS (17) ---
  {
    id: 'braess-paradox',
    tag: 'systems',
    title: { zh: 'Braess 悖論', en: "Braess's Paradox" },
    origin: { zh: '交通與系統 · 1968 · Dietrich Braess', en: 'Systems · 1968 · Dietrich Braess' },
    bullet: {
      zh: '在擁塞網路裡多開一條捷徑，每個人理性切換路線後，反而會讓所有人整體更慢。',
      en: 'Adding a shortcut to a congested network can make every commuter slower once each person rationally chases the new route.'
    },
    edge: {
      zh: '失效機制：個體局部最佳化的納許均衡，不等於系統全域最佳。',
      en: 'Mechanism: selfish route equilibrium diverges sharply from the system optimum.'
    },
    query: '"Braess paradox" network Nash equilibrium traffic'
  },
  {
    id: 'goodharts-law',
    tag: 'systems',
    title: { zh: '古德哈特定律', en: "Goodhart's Law" },
    origin: { zh: '經濟與治理 · 1975 · Charles Goodhart', en: 'Economics · 1975 · Charles Goodhart' },
    bullet: {
      zh: '當一個指標變成考核目標，它就不再是個好指標。',
      en: 'When a measure becomes a target, it ceases to be a good measure.'
    },
    edge: {
      zh: '常用的是 1997 年 Strathern 精煉版；原始語境指貨幣政策調控失效。',
      en: 'Famous phrasing by Marilyn Strathern (1997); coined for monetary policy control.'
    },
    query: '"Goodhart\'s law" Strathern metric gaming proxy'
  },
  {
    id: 'campbells-law',
    tag: 'systems',
    title: { zh: '坎貝爾定律', en: "Campbell's Law" },
    origin: { zh: '社會方法論 · 1976 · Donald T. Campbell', en: 'Methodology · 1976 · Donald T. Campbell' },
    bullet: {
      zh: '單一量化指標越常被拿來做高風險社會決策，就越容易遭受腐化與扭曲，最終反而摧毀它想監測的流程。',
      en: 'The more a quantitative social indicator drives high-stakes decisions, the more it corrupts both the metric and the process it monitors.'
    },
    edge: {
      zh: '與古德哈特的差異：強調權力獎懲會從源頭扭曲資料產生過程。',
      en: 'Sharper than Goodhart: stresses corruption of the underlying institutional process.'
    },
    query: '"Campbell\'s law" high-stakes testing distortion'
  },
  {
    id: 'conways-law',
    tag: 'systems',
    title: { zh: '康威定律', en: "Conway's Law" },
    origin: { zh: '軟體架構 · 1968 · Melvin Conway', en: 'Architecture · 1968 · Melvin Conway' },
    bullet: {
      zh: '任何組織設計出來的系統，結構上必然複製這個組織自己的溝通架構。',
      en: 'Any organization that designs a system inevitably produces a design that mirrors its own communication structure.'
    },
    edge: {
      zh: '四個彼此不說話的小隊，寫出來的編譯器就是四個階段。',
      en: 'Four siloed teams assigned a compiler reliably ship a four-pass compiler.'
    },
    query: '"Conway\'s law" reverse Conway maneuver architecture'
  },
  {
    id: 'galls-law',
    tag: 'systems',
    title: { zh: '加爾定律', en: "Gall's Law" },
    origin: { zh: '系統設計 · 1975 · John Gall', en: 'Systems · 1975 · John Gall' },
    bullet: {
      zh: '每個能正常運作的複雜系統，都是從一個能運作的簡單系統演化來的；從零直接打造的複雜系統永遠動不了。',
      en: 'A complex system that works invariably evolved from a simple system that worked; one built complex from scratch never works.'
    },
    edge: {
      zh: '而且也不能中途靠補丁修好，得回到能動的最小核重新長。',
      en: 'Patching it rarely saves it—you have to restart from a working simple core.'
    },
    query: '"Gall\'s law" Systemantics complex system evolution'
  },
  {
    id: 'brooks-law',
    tag: 'systems',
    title: { zh: '布魯克斯法則', en: "Brooks's Law" },
    origin: { zh: '軟體工程 · 1975 · Fred Brooks', en: 'Engineering · 1975 · Fred Brooks' },
    bullet: {
      zh: '對已經延誤的軟體專案加人手，只會讓它延誤得更久。',
      en: 'Adding manpower to a late software project makes it later.'
    },
    edge: {
      zh: '邊際產出被兩倍吞噬：老手得花時間帶新人，溝通邊數則以 n(n−1)/2 暴增。',
      en: 'Onboarding drains senior capacity while communication channels grow quadratically.'
    },
    query: '"Brooks\'s law" Mythical Man-Month communication overhead'
  },
  {
    id: 'parkinsons-law',
    tag: 'systems',
    title: { zh: '帕金森定律', en: "Parkinson's Law" },
    origin: { zh: '組織觀察 · 1955 · C. Northcote Parkinson', en: 'Organizations · 1955 · C. Northcote Parkinson' },
    bullet: {
      zh: '工作會自動膨脹，直到填滿所有可供完成它的時間。',
      en: 'Work expands so as to fill the time available for its completion.'
    },
    edge: {
      zh: '原本來自他對英國殖民部編制的諷刺觀察：管的事越少，官員越會彼此製造工作。',
      en: 'Derived from British bureaucracy: staff grows even as actual workload shrinks.'
    },
    query: '"Parkinson\'s law" bureaucracy 1955 Economist'
  },
  {
    id: 'peter-principle',
    tag: 'systems',
    title: { zh: '彼得原理', en: 'Peter Principle' },
    origin: { zh: '階層組織 · 1969 · Laurence J. Peter', en: 'Hierarchy · 1969 · Laurence J. Peter' },
    bullet: {
      zh: '在階層組織裡，每個員工都會一路晉升到他無法勝任的職位，然後停在那裡。',
      en: 'In a hierarchy, every employee tends to rise to their level of incompetence—and stay there.'
    },
    edge: {
      zh: '根源是拿舊角色的表現當新角色的預測指標，頂尖工程師不等於頂尖經理。',
      en: 'Promotion rewards past-role skill rather than next-role fit.'
    },
    query: '"Peter Principle" promotion hierarchy incompetence study'
  },
  {
    id: 'jevons-paradox',
    tag: 'systems',
    title: { zh: '傑文斯悖論', en: 'Jevons Paradox' },
    origin: { zh: '能源經濟 · 1865 · William Stanley Jevons', en: 'Economics · 1865 · William Stanley Jevons' },
    bullet: {
      zh: '技術讓資源使用效率提高、單位成本下降後，總消耗量往往不減反增。',
      en: 'When technological progress makes a resource more efficient to use, total consumption often rises rather than falls.'
    },
    edge: {
      zh: '蒸汽機更省煤後，煤炭開採量暴增；便宜的算力與頻寬同樣吞噬更多應用場景。',
      en: 'More efficient steam engines exploded coal demand; cheaper compute creates new demand.'
    },
    query: '"Jevons paradox" rebound effect efficiency consumption'
  },
  {
    id: 'induced-demand',
    tag: 'systems',
    title: { zh: '誘發需求', en: 'Induced Demand' },
    origin: { zh: '都市交通 · 1960s · 運輸經濟學', en: 'Urban Systems · 1960s · Transport Economics' },
    bullet: {
      zh: '拓寬道路只會讓原本不開車的人改上路，幾年後擁塞率會精準回到拓寬前的水準。',
      en: 'Widening a highway pulls latent trips onto the road until congestion settles right back where it started.'
    },
    edge: {
      zh: '供給下降了時間價格，需求沿曲線擴張；這是都市交通版的「基本擁塞定律」。',
      en: 'Extra capacity lowers the time price of driving, inviting latent demand.'
    },
    query: '"induced demand" Duranton Turner fundamental law road congestion'
  },
  {
    id: 'chestertons-fence',
    tag: 'systems',
    title: { zh: '切斯特頓的柵欄', en: "Chesterton's Fence" },
    origin: { zh: '制度演化 · 1929 · G. K. Chesterton', en: 'Institutions · 1929 · G. K. Chesterton' },
    bullet: {
      zh: '路上橫著一道你看不懂用途的柵欄時，先別急著拆；搞懂當初是誰為了什麼蓋它，才配談拆除。',
      en: 'Never tear down a fence across a road until you know the exact reason it was put up.'
    },
    edge: {
      zh: '看不見的好處，常常是被舊規則靜悄悄壓住的歷史災難。',
      en: 'Invisible benefits are often silent disasters the old rule still prevents.'
    },
    query: '"Chesterton\'s fence" second-order reform systems'
  },
  {
    id: 'ashbys-law',
    tag: 'systems',
    title: { zh: '艾許比必要多樣性定律', en: 'Law of Requisite Variety' },
    origin: { zh: '控制論 · 1956 · W. Ross Ashby', en: 'Cybernetics · 1956 · W. Ross Ashby' },
    bullet: {
      zh: '控制器內部可用的應對狀態，至少要跟環境干擾一樣多樣，才有可能穩定控制系統。',
      en: 'Only variety can absorb variety: a regulator needs at least as many distinct responses as the environment throws disturbances.'
    },
    edge: {
      zh: '死板規則想管高度變動的世界，結果只剩兩種：失控，或靠私下繞道維持運作。',
      en: 'Rigid rules against volatile environments trigger either collapse or shadow workarounds.'
    },
    query: '"Law of Requisite Variety" Ross Ashby cybernetics'
  },
  {
    id: 'littles-law',
    tag: 'systems',
    title: { zh: '利特爾法則', en: "Little's Law" },
    origin: { zh: '排隊理論 · 1961 · John Little', en: 'Queueing · 1961 · John Little' },
    bullet: {
      zh: '穩定系統中，在製品數量等於到達率乘以平均停留時間（L = λW）；想壓短等待時間，最直接的是限制同時進行的件數。',
      en: 'In any steady queue, average inventory equals arrival rate times average wait time (L = λW).'
    },
    edge: {
      zh: '不限機率分佈也成立；但多工並行會同時拉高 WIP 和交期。',
      en: 'Distribution-free theorem: slashing work-in-progress reliably cuts cycle time.'
    },
    query: '"Little\'s law" queueing theory WIP cycle time'
  },
  {
    id: 'amdahls-law',
    tag: 'systems',
    title: { zh: '阿姆達爾定律', en: "Amdahl's Law" },
    origin: { zh: '電腦架構 · 1967 · Gene Amdahl', en: 'Computing · 1967 · Gene Amdahl' },
    bullet: {
      zh: '整體加速上限永遠被「無法平行化」的那一小段卡死；就算其他九成變成零秒，剩一成串行最多也只能快十倍。',
      en: 'Overall speedup is hard-capped by the serial fraction: even infinitely fast parallelization of 90% yields at most a 10× gain.'
    },
    edge: {
      zh: '瓶頸以外的極致優化，邊際收益會瞬間歸零。',
      en: 'Optimizing anything outside the serial bottleneck converges quickly to zero.'
    },
    query: '"Amdahl\'s law" serial bottleneck speedup limit'
  },
  {
    id: 'hyrums-law',
    tag: 'systems',
    title: { zh: '海勒姆定律', en: "Hyrum's Law" },
    origin: { zh: 'API 演化 · 2010s · Hyrum Wright', en: 'Engineering · 2010s · Hyrum Wright' },
    bullet: {
      zh: '只要使用者夠多，系統裡每一個可觀察的行為——包括 Bug 和巧合的順序——最後都會有人依賴它。',
      en: 'With enough users of an API, every observable behavior—bugs and quirks included—will be depended on by somebody.'
    },
    edge: {
      zh: '寫在規格書外的隱性契約，才是真正鎖死系統演化的枷鎖。',
      en: 'Undocumented quirks quietly harden into permanent compatibility contracts.'
    },
    query: '"Hyrum\'s law" observable behavior implicit interface'
  },
  {
    id: 'postels-law',
    tag: 'systems',
    title: { zh: '波斯特爾法則', en: "Postel's Law" },
    origin: { zh: '網路協定 · 1980 · Jon Postel', en: 'Protocols · 1980 · Jon Postel' },
    bullet: {
      zh: '「對自己送出的嚴格，對別人送來的寬容」短期最方便，長期卻會養出滿街不合規的客戶端，最後拖垮整個生態。',
      en: 'Being liberal in what you accept eases short-term friction, yet silently breeds broken senders that ossify the entire ecosystem.'
    },
    edge: {
      zh: 'IETF 後續反思（RFC 9413）：寬容接收等同隱性放棄規格維護權。',
      en: 'RFC 9413 counters that tolerance erodes protocol compliance over time.'
    },
    query: '"Postel\'s law" RFC 9413 robustness principle critique'
  },
  {
    id: 'leaky-abstractions',
    tag: 'systems',
    title: { zh: '抽象滲漏定律', en: 'Law of Leaky Abstractions' },
    origin: { zh: '軟體工程 · 2002 · Joel Spolsky', en: 'Engineering · 2002 · Joel Spolsky' },
    bullet: {
      zh: '所有非平凡的抽象層，在某種程度上都是會漏水的；抽象省了日常打字，卻省不了出事時理解底層的成本。',
      en: 'All non-trivial abstractions leak to some degree; they save typing daily, never the cost of debugging the layer underneath.'
    },
    edge: {
      zh: '當延遲、斷線或記憶體溢出發生時，隱藏起來的現實會整批穿牆回來。',
      en: 'Packet loss, latency, and paging punch straight through clean-looking interfaces.'
    },
    query: '"Law of Leaky Abstractions" Joel Spolsky'
  },

  // --- COGNITION (17) ---
  {
    id: 'mcnamara-fallacy',
    tag: 'cognition',
    title: { zh: '麥納瑪拉謬誤', en: 'McNamara Fallacy' },
    origin: { zh: '量化盲點 · 1972 · Daniel Yankelovich', en: 'Cognition · 1972 · Daniel Yankelovich' },
    bullet: {
      zh: '先量最容易量的，忽視不好量的，最後直接宣告：量不到的東西不重要，甚至根本不存在。',
      en: 'Measure what is easy, dismiss what is hard to quantify, then declare anything unmeasured unimportant or nonexistent.'
    },
    edge: {
      zh: '越戰期間美軍緊盯敵軍陣亡人數，卻完全看不見士氣與民心的崩潰。',
      en: 'Named after Robert McNamara’s Vietnam body-count metrics ignoring morale.'
    },
    query: '"McNamara fallacy" Yankelovich quantitative bias'
  },
  {
    id: 'survivorship-bias',
    tag: 'cognition',
    title: { zh: '倖存者偏差', en: 'Survivorship Bias' },
    origin: { zh: '統計與認知 · 1943 · Abraham Wald', en: 'Cognition · 1943 · Abraham Wald' },
    bullet: {
      zh: '只盯著通過篩選留下來的樣本分析，會把沒回來的沉默大多數直接從因果圖上抹除。',
      en: 'Studying only what survived selection erases the silent failures that never made it into the dataset.'
    },
    edge: {
      zh: '返航轟炸機彈孔最多的地方不用加裝裝甲——彈孔空白的引擎艙才是致命點。',
      en: 'Wald armored the unscathed engines on returning bombers, not the bullet holes.'
    },
    query: '"survivorship bias" Abraham Wald WWII bombers'
  },
  {
    id: 'gell-mann-amnesia',
    tag: 'cognition',
    title: { zh: '蓋爾曼失憶效應', en: 'Gell-Mann Amnesia Effect' },
    origin: { zh: '媒體認知 · 2002 · Michael Crichton', en: 'Cognition · 2002 · Michael Crichton' },
    bullet: {
      zh: '讀到自己專精領域的報導覺得錯漏百出，翻到下一頁的陌生領域，卻又立刻相信它寫得精準可靠。',
      en: 'You notice glaring errors in news about your own field, turn the page, and immediately trust the paper on every other topic.'
    },
    edge: {
      zh: '記憶沒有斷裂，斷裂的是我們對「跨領域不確定性」的遷移能力。',
      en: 'Domain skepticism fails to generalize the moment expertise ends.'
    },
    query: '"Gell-Mann amnesia effect" Michael Crichton'
  },
  {
    id: 'curse-of-knowledge',
    tag: 'cognition',
    title: { zh: '知識的詛咒', en: 'Curse of Knowledge' },
    origin: { zh: '行為經濟 · 1989 · Camerer et al.', en: 'Cognition · 1989 · Camerer et al.' },
    bullet: {
      zh: '一旦自己徹底懂了一件事，大腦就幾乎無法真實模擬「還不懂它」是什麼體感。',
      en: 'Once you know something well, your mind struggles to simulate how opaque it sounds to someone who does not.'
    },
    edge: {
      zh: '經典敲歌實驗：敲的人以為一半的人聽得出來，實際辨識率只有 2.5%。',
      en: 'Newton’s tapper study (1990): tappers guessed 50% recognition; only 2.5% succeeded.'
    },
    query: '"curse of knowledge" Elizabeth Newton tappers listeners'
  },
  {
    id: 'illusion-of-explanatory-depth',
    tag: 'cognition',
    title: { zh: '解釋深度錯覺', en: 'Illusion of Explanatory Depth' },
    origin: { zh: '認知心理 · 2002 · Rozenblit & Keil', en: 'Cognition · 2002 · Rozenblit & Keil' },
    bullet: {
      zh: '人總是把「看過名詞」誤認成「懂運作原理」，直到被迫把抽水馬桶或腳踏車一步步畫出來才露餡。',
      en: 'People confuse familiarity with causal mastery until forced to explain a zipper or bicycle step by step.'
    },
    edge: {
      zh: '這在政治立場與複雜政策討論裡特別劇烈，畫不出機制卻自信滿滿。',
      en: 'Especially stark in policy debates: confidence collapses once mechanisms are requested.'
    },
    query: '"illusion of explanatory depth" Rozenblit Keil'
  },
  {
    id: 'streetlight-effect',
    tag: 'cognition',
    title: { zh: '路燈效應', en: 'Streetlight Effect' },
    origin: { zh: '觀察偏誤 · 2010 命名 · David H. Freedman', en: 'Cognition · 2010 named · David H. Freedman' },
    bullet: {
      zh: '鑰匙明明掉在暗巷裡，人卻專挑路燈底下找，只因為那裡光線最亮、最好搜。',
      en: 'Searching for lost keys strictly under the streetlamp because that is where the light is easiest to see by.'
    },
    edge: {
      zh: '公開資料集與熱門研究題目，就是學術與商業裡最明亮的那盞路燈。',
      en: 'Clean existing datasets draw disproportionate effort away from harder truths.'
    },
    query: '"streetlight effect" observational bias Freedman'
  },
  {
    id: 'fundamental-attribution-error',
    tag: 'cognition',
    title: { zh: '基本歸因謬誤', en: 'Fundamental Attribution Error' },
    origin: { zh: '社會心理 · 1977 · Lee Ross', en: 'Psychology · 1977 · Lee Ross' },
    bullet: {
      zh: '解釋別人出錯時直覺歸咎給「他人品或能力有問題」，輪到自己出錯時則歸咎給「當時環境逼不得已」。',
      en: 'We blame others’ failures on their character while blaming our own identical failures on bad circumstances.'
    },
    edge: {
      zh: '視角差造成了資訊不對稱：我們看見自己承受的壓力，只看見別人做出來的動作。',
      en: 'Actors see constraints around them; observers see only the behavior itself.'
    },
    query: '"fundamental attribution error" correspondence bias Lee Ross'
  },
  {
    id: 'naive-realism',
    tag: 'cognition',
    title: { zh: '素樸實在論', en: 'Naive Realism' },
    origin: { zh: '社會心理 · 1996 · Ross & Ward', en: 'Psychology · 1996 · Ross & Ward' },
    bullet: {
      zh: '我相信自己看見的是客觀現實；跟我意見不同的人，不是資訊不足、太懶，就是被私心或意識形態遮蔽了。',
      en: 'You feel you see reality unfiltered, so dissenters must be uninformed, lazy, or biased.'
    },
    edge: {
      zh: '它解釋了為什麼「越理性聰明」的人，在價值衝突中越容易低估對方的真誠。',
      en: 'Smart debaters still underestimate honest disagreement shaped by different priors.'
    },
    query: '"naive realism" psychology Ross Ward disagreement'
  },
  {
    id: 'bikeshedding',
    tag: 'cognition',
    title: { zh: '瑣事定律／自行車棚效應', en: "Parkinson's Law of Triviality" },
    origin: { zh: '會議心理 · 1957 · C. Northcote Parkinson', en: 'Organizations · 1957 · C. Northcote Parkinson' },
    bullet: {
      zh: '委員會會花兩分鐘通過核電廠預算，再花四十分鐘爭論員工自行車棚該漆什麼顏色。',
      en: 'A committee approves a nuclear reactor in two minutes, then argues forty minutes over the bike shed’s paint color.'
    },
    edge: {
      zh: '投入的討論時間跟議題難度反比，因為每個平庸的參與者都能對小事發表意見。',
      en: 'Discussion time scales inversely with complexity because trivialities invite everyone’s input.'
    },
    query: '"Law of Triviality" bikeshedding Parkinson'
  },
  {
    id: 'ikea-effect',
    tag: 'cognition',
    title: { zh: '宜家效應', en: 'IKEA Effect' },
    origin: { zh: '消費心理 · 2012 · Norton, Mochon & Ariely', en: 'Psychology · 2012 · Norton, Mochon & Ariely' },
    bullet: {
      zh: '只要親自流過汗組裝起來，人就會嚴重高估那件半成品的客觀品質與市場價值。',
      en: 'Putting your own labor into assembling something makes you drastically overvalue its objective worth.'
    },
    edge: {
      zh: '但前提是「有順利完成」；組裝失敗的作品不會觸發這個光環。',
      en: 'Vanishes if assembly fails—only completed labor inflates perceived value.'
    },
    query: '"IKEA effect" Norton Mochon Ariely labor love'
  },
  {
    id: 'zeigarnik-effect',
    tag: 'cognition',
    title: { zh: '蔡格尼克效應', en: 'Zeigarnik Effect' },
    origin: { zh: '記憶心理 · 1927 · Bluma Zeigarnik', en: 'Memory · 1927 · Bluma Zeigarnik' },
    bullet: {
      zh: '沒結案的任務比已經做完的事更容易反覆占據工作記憶，像背景沒關掉的視窗持續耗電。',
      en: 'Interrupted or unfinished tasks stick in memory and keep quietly draining attention until closed.'
    },
    edge: {
      zh: '起源於觀察維也納餐廳服務生：帳單一結清，他們立刻忘掉剛才那桌點了什麼。',
      en: 'Inspired by waiters who remembered unpaid orders flawlessly and forgot them once paid.'
    },
    query: '"Zeigarnik effect" incomplete tasks memory replication'
  },
  {
    id: 'peak-end-rule',
    tag: 'cognition',
    title: { zh: '峰終定律', en: 'Peak–End Rule' },
    origin: { zh: '行為心理 · 1993 · Kahneman et al.', en: 'Psychology · 1993 · Kahneman et al.' },
    bullet: {
      zh: '事後回想一段經歷好不好，大腦幾乎不算總時長，只抓「最強烈的高低點」和「結尾那瞬間」來打分。',
      en: 'Memory judges an experience by its emotional peak and its ending, largely ignoring total duration.'
    },
    edge: {
      zh: '這叫「時長忽略」：多加一段沒那麼痛的結尾，反而可能讓整段記憶變好。',
      en: 'Duration neglect: extending pain at a milder intensity can raise retrospective ratings.'
    },
    query: '"peak-end rule" duration neglect Kahneman colonoscopy'
  },
  {
    id: 'ironic-process-theory',
    tag: 'cognition',
    title: { zh: '白熊效應／諷刺性反彈', en: 'Ironic Process Theory' },
    origin: { zh: '認知控制 · 1987 · Daniel Wegner', en: 'Cognition · 1987 · Daniel Wegner' },
    bullet: {
      zh: '越用力壓抑「不要想一隻白熊」，大腦監控系統越得不斷掃描它，壓力一來反而讓它越鮮明地彈出來。',
      en: 'Trying hard not to think of a white bear forces your monitor process to keep checking for it, making it rebound under stress.'
    },
    edge: {
      zh: '負面指令往往得先召喚目標物才能執行抑制。',
      en: 'Negative targets still activate the mental representation you aim to suppress.'
    },
    query: '"ironic process theory" white bear Wegner'
  },
  {
    id: 'spotlight-effect',
    tag: 'cognition',
    title: { zh: '聚光燈效應', en: 'Spotlight Effect' },
    origin: { zh: '社會認知 · 2000 · Thomas Gilovich et al.', en: 'Psychology · 2000 · Thomas Gilovich et al.' },
    bullet: {
      zh: '我們預設大家都盯著自己的小失誤看，其實旁人的注意力早就忙著打理自己的尷尬了。',
      en: 'We routinely overestimate how closely others notice our appearance or blunders—they are busy watching themselves.'
    },
    edge: {
      zh: '穿著尷尬 T 恤走進教室的實驗：本人猜一半人注意到，實際不到四分之一。',
      en: 'Barry Manilow shirt study: wearers guessed 50% noticed; under 25% actually did.'
    },
    query: '"spotlight effect" Gilovich Barry Manilow shirt'
  },
  {
    id: 'semmelweis-reflex',
    tag: 'cognition',
    title: { zh: '塞麥爾維斯反射', en: 'Semmelweis Reflex' },
    origin: { zh: '科學史 · 1847 · Ignaz Semmelweis', en: 'History of Science · 1847 · Ignaz Semmelweis' },
    bullet: {
      zh: '當新證據直接威脅既有權威與職業認同時，群體會本能地反射性否定它，而不是先檢驗數據。',
      en: 'The knee-jerk rejection of fresh evidence because it clashes with entrenched norms, status, or identity.'
    },
    edge: {
      zh: '他證明洗手能大幅降低產褥熱死亡率，同僚卻覺得「紳士的手怎麼會髒」。',
      en: 'Doctors rejected handwashing partly out of outrage that gentlemen’s hands could be unclean.'
    },
    query: '"Semmelweis reflex" Ignaz Semmelweis handwashing'
  },
  {
    id: 'cryptomnesia',
    tag: 'cognition',
    title: { zh: '潛隱記憶', en: 'Cryptomnesia' },
    origin: { zh: '記憶錯覺 · 1899 · Théodore Flournoy', en: 'Memory · 1899 · Théodore Flournoy' },
    bullet: {
      zh: '你真心以為某個點子是自己剛原創的，其實只是忘了自己幾個月前在哪裡讀過或聽過它。',
      en: 'Mistaking a forgotten memory for a brand-new original idea, with zero conscious intent to copy.'
    },
    edge: {
      zh: '資訊來源標籤遺失比內容遺失更快，造就了大量「無辜的撞梗」。',
      en: 'Source memory decays faster than content memory, fueling inadvertent plagiarism.'
    },
    query: '"cryptomnesia" inadvertent plagiarism source monitoring'
  },
  {
    id: 'apophenia',
    tag: 'cognition',
    title: { zh: '空想性錯視／模式幻覺', en: 'Apophenia' },
    origin: { zh: '神經與認知 · 1958 · Klaus Conrad', en: 'Cognition · 1958 · Klaus Conrad' },
    bullet: {
      zh: '人類大腦寧可錯把雜訊當訊號，也不願漏掉一隻草叢裡的掠食者——所以我們到處都能腦補出因果與預兆。',
      en: 'Brains favor false positives over missed threats, spotting meaningful patterns inside pure random noise.'
    },
    edge: {
      zh: '演化上「聽風誤當老虎」免費，「把老虎當成風」一次就出局。',
      en: 'Mistaking wind for a tiger is cheap; the reverse ends the lineage.'
    },
    query: '"apophenia" Klaus Conrad patternicity type I error'
  },

  // --- INCENTIVES (17) ---
  {
    id: 'cobra-effect',
    tag: 'incentives',
    title: { zh: '眼鏡蛇效應', en: 'Cobra Effect' },
    origin: { zh: '激勵反噬 · 2001 命名 · Horst Siebert', en: 'Incentives · 2001 named · Horst Siebert' },
    bullet: {
      zh: '賞金想解決問題，卻把「養出更多問題」變成了有利可圖的新生意。',
      en: 'A bounty meant to solve a problem accidentally turns manufacturing the problem into a profitable industry.'
    },
    edge: {
      zh: '史實較明確的同構案例是殖民時期河內的鼠尾懸賞：有人開始剪尾放生、甚至養鼠。',
      en: 'Documented historical case: Hanoi’s 1902 rat-tail bounty led locals to farm rats.'
    },
    query: '"Cobra effect" Hanoi rat tail perverse incentive'
  },
  {
    id: 'peltzman-effect',
    tag: 'incentives',
    title: { zh: '佩爾茲曼效應／風險補償', en: 'Peltzman Effect' },
    origin: { zh: '風險行為 · 1975 · Sam Peltzman', en: 'Economics · 1975 · Sam Peltzman' },
    bullet: {
      zh: '安全感一提升，人往往把省下來的風險額度重新花掉——開得更快、煞得更晚。',
      en: 'When safety measures lower perceived danger, people often offset part of the gain by taking bolder risks.'
    },
    edge: {
      zh: '不是安全配備無效，而是它改變了行為邊際成本，讓部分收益流向了「更高速度」。',
      en: 'Safety gear still saves lives overall, while shifting risk tolerance at the margin.'
    },
    query: '"Peltzman effect" risk compensation safety regulation'
  },
  {
    id: 'streisand-effect',
    tag: 'incentives',
    title: { zh: '史翠珊效應', en: 'Streisand Effect' },
    origin: { zh: '傳播反噬 · 2005 命名 · Mike Masnick', en: 'Media · 2005 named · Mike Masnick' },
    bullet: {
      zh: '越動用權力強硬掩蓋一件原本沒人看的小事，越是替它免費買下全網頭條。',
      en: 'Attempting to suppress an obscure piece of information reliably turns it into a viral headline.'
    },
    edge: {
      zh: '2003 年提告下架海邊空拍圖前，那張照片只被下載了 6 次（其中 2 次還是律師）。',
      en: 'Before the 2003 lawsuit, the coastal photo had 6 downloads—two by her lawyers.'
    },
    query: '"Streisand effect" Mike Masnick 2003 lawsuit'
  },
  {
    id: 'principal-agent-problem',
    tag: 'incentives',
    title: { zh: '委託—代理問題', en: 'Principal–Agent Problem' },
    origin: { zh: '契約經濟 · 1970s · Ross / Jensen & Meckling', en: 'Economics · 1970s · Jensen & Meckling' },
    bullet: {
      zh: '替你做事的人，只要手握你看不見的資訊、利益又跟你不同步，他理性上會先替自己最佳化。',
      en: 'Whenever someone acts on your behalf with private information and misaligned payoffs, they rationally optimize for themselves.'
    },
    edge: {
      zh: '房仲想快點成交賺週轉，賣方想多等三個月多賣價差；這不是品格問題，是函數不同。',
      en: 'Agents optimize volume and speed; principals optimize price—a structural conflict.'
    },
    query: '"principal-agent problem" agency cost moral hazard'
  },
  {
    id: 'tragedy-of-the-commons',
    tag: 'incentives',
    title: { zh: '公地悲劇', en: 'Tragedy of the Commons' },
    origin: { zh: '公共資源 · 1968 · Garrett Hardin', en: 'Economics · 1968 · Garrett Hardin' },
    bullet: {
      zh: '多放一頭牛的收益全歸自己，草地被啃光的代價大家平攤，最後所有人一起餓死。',
      en: 'When gains from exploiting a shared resource are private and costs are socialized, rational users deplete it to collapse.'
    },
    edge: {
      zh: '真正的前提是「無規則的開放取用」，不等於一切共有財都必然悲劇。',
      en: 'Applies strictly to unregulated open-access pools, not governed commons.'
    },
    query: '"tragedy of the commons" open access Hardin Ostrom'
  },
  {
    id: 'ostrom-polycentric',
    tag: 'incentives',
    title: { zh: '奧斯特羅姆自治原則', en: "Ostrom's Commons Governance" },
    origin: { zh: '制度經濟 · 1990 · Elinor Ostrom', en: 'Institutions · 1990 · Elinor Ostrom' },
    bullet: {
      zh: '公地不必非靠國有化或私有化才能活；邊界清楚、能互相監督、分級處罰的小型社群照樣撐上幾百年。',
      en: 'Shared resources survive for centuries without privatization or central states when locals hold clear boundaries, monitoring, and graduated sanctions.'
    },
    edge: {
      zh: '打破「非市場即政府」的假二分法；瑞士高山牧場與日本入會林是實證案例。',
      en: 'Breaks the market-vs-state binary using long-lived Swiss pastures and Japanese forests.'
    },
    query: '"Elinor Ostrom" eight design principles commons'
  },
  {
    id: 'market-for-lemons',
    tag: 'incentives',
    title: { zh: '檸檬市場效應', en: 'Market for Lemons' },
    origin: { zh: '資訊不對稱 · 1970 · George Akerlof', en: 'Economics · 1970 · George Akerlof' },
    bullet: {
      zh: '買方看不出好壞時，只能按平均品質出價；結果好貨嫌虧本退出市場，剩下的全是爛貨，惡性循環到底。',
      en: 'When buyers cannot tell quality apart, they pay average prices—driving good sellers out until only lemons remain.'
    },
    edge: {
      zh: '逆選擇會讓明明雙方都想成交的市場直接歸零。',
      en: 'Adverse selection collapses mutually beneficial trade without credible verification.'
    },
    query: '"Market for Lemons" George Akerlof adverse selection'
  },
  {
    id: 'greshams-law',
    tag: 'incentives',
    title: { zh: '格雷欣法則', en: "Gresham's Law" },
    origin: { zh: '貨幣史 · 1858 命名 · H. D. MacLeod', en: 'Economics · 1858 named · H. D. MacLeod' },
    bullet: {
      zh: '當兩種貨幣被法令硬綁成同面額時，「劣幣驅逐良幣」：好幣被藏進抽屜，流通的只剩成色差的。',
      en: 'Under legal-tender price controls, bad money drives good money out of circulation as people hoard the better coin.'
    },
    edge: {
      zh: '關鍵前提常常被漏掉：只有「強制同價」才會劣驅良；自由浮動匯率下反而是良驅劣。',
      en: 'Requires forced par pricing; without price controls, good money displaces bad.'
    },
    query: '"Gresham\'s law" legal tender Thiers law'
  },
  {
    id: 'baumols-cost-disease',
    tag: 'incentives',
    title: { zh: '包莫爾成本病', en: "Baumol's Cost Disease" },
    origin: { zh: '勞動經濟 · 1966 · Baumol & Bowen', en: 'Economics · 1966 · Baumol & Bowen' },
    bullet: {
      zh: '演奏一場貝多芬弦樂四重奏今天仍要四個人和半小時，但他們的薪水得跟著半導體與金融業一起漲。',
      en: 'A string quartet still takes four players and thirty minutes, yet its wages must rise to compete with surging-productivity sectors.'
    },
    edge: {
      zh: '醫療、教育、照護之所以越來越貴，核心原因往往不是變沒效率，而是別的產業進步太快。',
      en: 'Explains surging healthcare and tuition costs without needing to blame inefficiency.'
    },
    query: '"Baumol\'s cost disease" productivity stagnant sector'
  },
  {
    id: 'shirky-principle',
    tag: 'incentives',
    title: { zh: '舍基原則', en: 'Shirky Principle' },
    origin: { zh: '組織轉型 · 2010 · Clay Shirky', en: 'Institutions · 2010 · Clay Shirky' },
    bullet: {
      zh: '體制會盡全力保護「它被設立出來想解決的那個問題」，因為問題一旦消失，這個體制也就失去存在理由。',
      en: 'Institutions will try to preserve the very problem to which they are the solution.'
    },
    edge: {
      zh: '這不是少數人陰謀，而是薪水、地位和部門預算全都綁在「問題還在」。',
      en: 'Driven by budgets and careers tied to the problem’s persistence, not conspiracy.'
    },
    query: '"Shirky principle" institution preserve problem'
  },
  {
    id: 'pournelles-iron-law',
    tag: 'incentives',
    title: { zh: '官僚鐵律', en: "Pournelle's Iron Law" },
    origin: { zh: '組織政治 · 1970s · Jerry Pournelle', en: 'Organizations · 1970s · Jerry Pournelle' },
    bullet: {
      zh: '任何官僚組織都會慢慢分裂成兩派：專心做本業的人，和專心維護組織本身的人——而後者幾乎永遠掌權。',
      en: 'In any bureaucracy, those devoted to the mission and those devoted to the bureaucracy itself eventually split—and the latter always wins control.'
    },
    edge: {
      zh: '因為維護流程的人每天開會爭預算，做本業的人忙著把東西做出來。',
      en: 'Caretakers optimize meetings and turf; builders stay buried in actual work.'
    },
    query: '"Pournelle\'s iron law of bureaucracy"'
  },
  {
    id: 'enshittification',
    tag: 'incentives',
    title: { zh: '平台劣化循環', en: 'Enshittification' },
    origin: { zh: '數位平台 · 2022 · Cory Doctorow', en: 'Tech Economics · 2022 · Cory Doctorow' },
    bullet: {
      zh: '平台先補貼用戶圈地，再剝削用戶討好商家，最後把兩邊都鎖死、把剩餘價值全抽回自己口袋。',
      en: 'Platforms start good to users, then squeeze users for business customers, then squeeze both sides to harvest rents once switching costs lock everyone in.'
    },
    edge: {
      zh: '轉移成本越高的網路，劣化速度越敢放膽加速。',
      en: 'High switching costs turn goodwill from a necessity into a dispensable expense.'
    },
    query: '"enshittification" Cory Doctorow platform decay'
  },
  {
    id: 'cantillon-effect',
    tag: 'incentives',
    title: { zh: '坎蒂隆效應', en: 'Cantillon Effect' },
    origin: { zh: '貨幣理論 · 1755 · Richard Cantillon', en: 'Monetary · 1755 · Richard Cantillon' },
    bullet: {
      zh: '新印出來的錢從不是均勻灑進經濟裡的；最先拿到它的人能用舊物價掃貨，最後拿到的人只剩通膨。',
      en: 'Newly created money never enters the economy evenly: early recipients buy at old prices while latecomers inherit inflation.'
    },
    edge: {
      zh: '貨幣擴張的財富再分配效應，遠在 CPI 指標上跳動之前就已完成。',
      en: 'Distributional skew hits long before consumer price indices visibly move.'
    },
    query: '"Cantillon effect" non-neutrality of money inflation'
  },
  {
    id: 'lucas-critique',
    tag: 'incentives',
    title: { zh: '盧卡斯批判', en: 'Lucas Critique' },
    origin: { zh: '總體經濟 · 1976 · Robert Lucas', en: 'Macroeconomics · 1976 · Robert Lucas' },
    bullet: {
      zh: '拿歷史統計關係預測新政策會失敗，因為人會看懂新規則並改換打法，連原本的統計關係自己都會變形。',
      en: 'Historical correlations break when policy changes, because people observe the new rule and adapt their behavior.'
    },
    edge: {
      zh: '社會系統裡的實驗對象會偷看實驗設計，物理粒子不會。',
      en: 'Atoms do not read policy announcements; economic actors do.'
    },
    query: '"Lucas critique" econometric policy evaluation 1976'
  },
  {
    id: 'paradox-of-thrift',
    tag: 'incentives',
    title: { zh: '節儉悖論', en: 'Paradox of Thrift' },
    origin: { zh: '總體經濟 · 1936 · John Maynard Keynes', en: 'Macroeconomics · 1936 · John Maynard Keynes' },
    bullet: {
      zh: '衰退時每個人理性地多存一點錢，合起來卻會抽乾市場需求，讓大家的收入萎縮到最後更沒錢可存。',
      en: 'If everyone rationally saves more during a downturn, aggregate demand collapses—shrinking total income and leaving society saving less.'
    },
    edge: {
      zh: '經典的合成謬誤：對單一家庭成立的保命原則，放大到全域可能變成災難。',
      en: 'Classic fallacy of composition: prudent micro behavior turns destructive in aggregate.'
    },
    query: '"paradox of thrift" Keynes fallacy of composition'
  },
  {
    id: 'veblen-good',
    tag: 'incentives',
    title: { zh: '凡勃倫效應', en: 'Veblen Good' },
    origin: { zh: '炫耀消費 · 1899 · Thorstein Veblen', en: 'Economics · 1899 · Thorstein Veblen' },
    bullet: {
      zh: '某些東西漲價反而更好賣，因為高價本身就是拿來給旁人看懂的財力訊號。',
      en: 'Some goods sell more as price climbs, because the steep tag itself functions as a costly signal of status.'
    },
    edge: {
      zh: '一打折，它賣掉的不只利潤，還有讓買家願意掏錢的核心功能。',
      en: 'Discounting destroys the very social scarcity the buyer paid to display.'
    },
    query: '"Veblen good" conspicuous consumption upward demand'
  },
  {
    id: 'iron-law-of-oligarchy',
    tag: 'incentives',
    title: { zh: '寡頭鐵律', en: 'Iron Law of Oligarchy' },
    origin: { zh: '政治社會 · 1911 · Robert Michels', en: 'Sociology · 1911 · Robert Michels' },
    bullet: {
      zh: '哪怕起初理念最平等、最反權威的組織，只要規模變大需要專業分工，最終都會收斂到少數核心掌權。',
      en: 'Even the most egalitarian movements evolve oligarchic leadership once scale demands specialization and permanent coordination.'
    },
    edge: {
      zh: '控制資訊流與會議議程的能力，會隨組織年齡自然往少數人集中。',
      en: 'Administrative knowledge and agenda control compound around insiders.'
    },
    query: '"iron law of oligarchy" Robert Michels 1911'
  },

  // --- STRATEGY (17) ---
  {
    id: 'second-order-thinking',
    tag: 'strategy',
    title: { zh: '二階思維', en: 'Second-Order Thinking' },
    origin: { zh: '系統與投資 · 2011 · Howard Marks', en: 'Strategy · 2011 · Howard Marks' },
    bullet: {
      zh: '一階只問「這招會帶來什麼結果」，二階才追問「然後呢？對手與系統接著會怎麼反擊？」',
      en: 'First-order thinking asks what happens next; second-order thinking asks “And then what?” once others react.'
    },
    edge: {
      zh: '便宜又顯而易見的好主意，通常已經被一階市場提前定價完了。',
      en: 'Obvious first-order wins are usually priced in or neutralized by competitors.'
    },
    query: '"second-order thinking" Howard Marks "and then what"'
  },
  {
    id: 'nash-equilibrium',
    tag: 'strategy',
    title: { zh: '納許均衡', en: 'Nash Equilibrium' },
    origin: { zh: '賽局理論 · 1950 · John Nash', en: 'Game Theory · 1950 · John Nash' },
    bullet: {
      zh: '所有人都知道換一招只會讓自己更虧，於是集體卡死在一個誰也動不了的結果——即使大家都覺得那結果很爛。',
      en: 'A stable standoff where no player gains by changing strategy alone—even when every player hates the collective outcome.'
    },
    edge: {
      zh: '「穩定」只代表沒人能單獨逃出，不代表這場局公平、高效或雙贏。',
      en: 'Stability measures resistance to unilateral deviation, not welfare or fairness.'
    },
    query: '"Nash equilibrium" prisoner dilemma unilateral deviation'
  },
  {
    id: 'schelling-point',
    tag: 'strategy',
    title: { zh: '謝林焦點', en: 'Schelling Point' },
    origin: { zh: '協調賽局 · 1960 · Thomas Schelling', en: 'Game Theory · 1960 · Thomas Schelling' },
    bullet: {
      zh: '在完全無法聯絡的情況下，人仍會默契選中「顯眼到像約好一樣」的選項——例如紐約的中央車站正午十二點。',
      en: 'Without communication, people coordinate on a salient default—like Grand Central Terminal at noon.'
    },
    edge: {
      zh: '它的力量來自「我覺得你會覺得我會選它」的共同文化顯著性。',
      en: 'Saliency beats pure optimality when coordination must happen silently.'
    },
    query: '"Schelling point" focal point coordination game'
  },
  {
    id: 'dollar-auction',
    tag: 'strategy',
    title: { zh: '一美元拍賣陷阱', en: 'Dollar Auction' },
    origin: { zh: '非零和賽局 · 1971 · Martin Shubik', en: 'Game Theory · 1971 · Martin Shubik' },
    bullet: {
      zh: '拍賣一美元但「最高價與次高價都得付錢」，兩個理性玩家為了少虧一點，會一路喊價到超過一美元很多。',
      en: 'Auction a dollar where both top bidders must pay, and rational rivals bid past one dollar purely to stop losing.'
    },
    edge: {
      zh: '每一步加價當下看起來都理性，合起來卻是自我鎖死的毀滅性升級。',
      en: 'Locally rational loss-avoidance aggregates into catastrophic escalation.'
    },
    query: '"dollar auction" Martin Shubik escalation trap'
  },
  {
    id: 'winners-curse',
    tag: 'strategy',
    title: { zh: '贏家詛咒', en: "Winner's Curse" },
    origin: { zh: '拍賣理論 · 1971 · Capen, Clapp & Campbell', en: 'Auctions · 1971 · Capen, Clapp & Campbell' },
    bullet: {
      zh: '價值不確定的標案裡，得標的人往往正是全場估價「高估得最離譜」的那一位。',
      en: 'In common-value auctions, winning is bad news: it usually means your valuation error was the most optimistic in the room.'
    },
    edge: {
      zh: '最先從墨西哥灣油田競標被量化：贏標者事後平均報酬常遠低於預期。',
      en: 'Discovered in offshore oil lease bidding, where winners systematically overpaid.'
    },
    query: '"winner\'s curse" common value auction Capen'
  },
  {
    id: 'stag-hunt',
    tag: 'strategy',
    title: { zh: '獵鹿賽局', en: 'Stag Hunt' },
    origin: { zh: '信任賽局 · 1755 · Jean-Jacques Rousseau', en: 'Game Theory · 1755 · Jean-Jacques Rousseau' },
    bullet: {
      zh: '合作獵鹿報酬最高，但只要懷疑同伴可能跑去抓兔子，你自己先去抓兔子反而最保險。',
      en: 'Cooperating to catch a stag beats hunting hares, yet one whiff of distrust makes everyone rationally defect to safety.'
    },
    edge: {
      zh: '現實裡很多僵局不是惡意背叛的囚徒困境，而是「怕別人不信我」的信任均衡崩塌。',
      en: 'Often models real coordination better than Prisoner’s Dilemma: pure trust risk.'
    },
    query: '"stag hunt" Rousseau coordination game risk dominance'
  },
  {
    id: 'abilene-paradox',
    tag: 'strategy',
    title: { zh: '艾比林悖論', en: 'Abilene Paradox' },
    origin: { zh: '集體決策 · 1974 · Jerry B. Harvey', en: 'Organizations · 1974 · Jerry B. Harvey' },
    bullet: {
      zh: '一群人各自私下都不想去，卻因為以為「大家都想去」而不敢反對，最後集體開了幾小時車去做沒人想做的事。',
      en: 'A group collectively commits to a trip nobody actually wanted because each member misread everyone else’s politeness as enthusiasm.'
    },
    edge: {
      zh: '與團體迷思相反：成員並非意見一致，只是沒人先說出自己其實反對。',
      en: 'Unlike groupthink, consensus is illusory—everyone silently disagrees.'
    },
    query: '"Abilene paradox" Jerry Harvey false agreement'
  },
  {
    id: 'pluralistic-ignorance',
    tag: 'strategy',
    title: { zh: '多元無知', en: 'Pluralistic Ignorance' },
    origin: { zh: '社會規範 · 1931 · Allport & Katz', en: 'Sociology · 1931 · Allport & Katz' },
    bullet: {
      zh: '每個人心裡都不認同某條規範，卻看著別人的沉默表面，誤以為「全場只有我是異類」於是繼續裝下去。',
      en: 'A majority privately rejects a norm yet complies because everyone mistakes others’ outward silence for genuine belief.'
    },
    edge: {
      zh: '這也是為什麼有些看似牢不可破的社會共識，只要少數人打破沉默就會瞬間雪崩。',
      en: 'Explains why seemingly rigid norms can collapse overnight once silence breaks.'
    },
    query: '"pluralistic ignorance" preference falsification Kuran'
  },
  {
    id: 'information-cascade',
    tag: 'strategy',
    title: { zh: '資訊瀑布', en: 'Information Cascade' },
    origin: { zh: '群體行為 · 1992 · Bikhchandani et al.', en: 'Economics · 1992 · Bikhchandani et al.' },
    bullet: {
      zh: '當後來者覺得「前幾個人肯定知道什麼」，大家便放棄自己的判斷跟著排隊，把極微小的雜訊滾成全民共識。',
      en: 'Once latecomers assume earlier choosers hold better info, they drop their own signal and copy—locking the crowd onto arbitrary noise.'
    },
    edge: {
      zh: '一旦瀑布成型，後面一百個人跟風並不會新增任何一條獨立證據。',
      en: 'A hundred followers add zero fresh information to the pool.'
    },
    query: '"information cascade" herd behavior Bikhchandani 1992'
  },
  {
    id: 'moloch-trap',
    tag: 'strategy',
    title: { zh: '摩洛克協調陷阱', en: 'Moloch Trap' },
    origin: { zh: '多方賽局 · 2014 · Scott Alexander', en: 'Coordination · 2014 · Scott Alexander' },
    bullet: {
      zh: '不是有人想當反派，而是誰不跟著內捲、降質或越界，誰就會先被淘汰出局。',
      en: 'Nobody wants a race to the bottom, yet any competitor who refuses to cut corners gets wiped out by those who do.'
    },
    edge: {
      zh: '缺乏第三方強制約束時，競爭會自動把「道德克制」變成負資產。',
      en: 'Without binding coordination, unilateral restraint acts as a self-imposed penalty.'
    },
    query: '"Meditations on Moloch" multipolar trap coordination'
  },
  {
    id: 'red-queen-effect',
    tag: 'strategy',
    title: { zh: '紅皇后假說', en: 'Red Queen Hypothesis' },
    origin: { zh: '演化生物 · 1973 · Leigh Van Valen', en: 'Evolution · 1973 · Leigh Van Valen' },
    bullet: {
      zh: '在大家都在同時變快的賽場裡，你必須拚命全力奔跑，才勉強能留在原地。',
      en: 'In co-evolving arenas, you must run at full speed just to stay in the exact same place.'
    },
    edge: {
      zh: '競爭的絕對進步不一定提高利潤率，只會抬高「存活門檻」。',
      en: 'Industry-wide upgrades often raise the survival bar without raising margins.'
    },
    query: '"Red Queen hypothesis" Leigh Van Valen coevolution'
  },
  {
    id: 'signaling-theory',
    tag: 'strategy',
    title: { zh: '訊號理論', en: 'Signaling Theory' },
    origin: { zh: '資訊經濟 · 1973 · Michael Spence', en: 'Economics · 1973 · Michael Spence' },
    bullet: {
      zh: '訊號之所以可信，往往正因為它「昂貴、費時又難以偽造」；便宜好聽的承諾在資訊不對稱下等同零資訊。',
      en: 'Signals stay credible only when they are costly enough to deter fakers; cheap talk collapses in asymmetric markets.'
    },
    edge: {
      zh: '孔雀尾巴之所以有用，正是因為牠背著那麼誇張的弱點還活得下來。',
      en: 'Handicap principle: the visible cost itself proves underlying fitness.'
    },
    query: '"signaling theory" Michael Spence costly signal Zahavi'
  },
  {
    id: 'mimetic-desire',
    tag: 'strategy',
    title: { zh: '模仿慾望', en: 'Mimetic Desire' },
    origin: { zh: '社會哲學 · 1961 · René Girard', en: 'Philosophy · 1961 · René Girard' },
    bullet: {
      zh: '很多東西我們並不是真的需要，只是看見另一個人想要，於是那樣東西突然變得值得搶。',
      en: 'We rarely invent desires from scratch; we borrow them by watching what admired rivals chase.'
    },
    edge: {
      zh: '競爭往往越相似越熾熱——大家都在同一個獎池裡搶同一張貼紙。',
      en: 'Similarity breeds rivalry because identical models pursue the exact same scarce prize.'
    },
    query: '"mimetic desire" René Girard triangular desire'
  },
  {
    id: 'ooda-loop',
    tag: 'strategy',
    title: { zh: 'OODA 決策迴圈', en: 'OODA Loop' },
    origin: { zh: '戰略理論 · 1970s · John Boyd', en: 'Strategy · 1970s · John Boyd' },
    bullet: {
      zh: '觀察—定向—決策—行動；真正拉開勝負的往往不是單步聰明，而是「更新世界模型」比對方快半拍。',
      en: 'Observe, Orient, Decide, Act: tempo wins when your cycle updates your mental map faster than your rival can react.'
    },
    edge: {
      zh: '整條迴圈真正的樞紐是「定向」——一旦模型錯了，跑越快只是加速撞牆。',
      en: 'Orientation governs the loop; a flawed map just speeds up crashing.'
    },
    query: '"OODA loop" John Boyd orientation tempo'
  },
  {
    id: 'overton-window',
    tag: 'strategy',
    title: { zh: '奧弗頓之窗', en: 'Overton Window' },
    origin: { zh: '公共政策 · 1990s · Joseph Overton', en: 'Politics · 1990s · Joseph Overton' },
    bullet: {
      zh: '決定哪些方案能上談判桌的，常不是論證多扎實，而是當下社會覺得「算不算離譜」的可討論範圍。',
      en: 'What enters serious debate depends less on pure logic than on the moving window of ideas the public currently deems respectable.'
    },
    edge: {
      zh: '拋出原本不可能通過的極端方案，常會讓原先的激進方案瞬間顯得「溫和務實」。',
      en: 'Extreme anchors shift the center by recasting once-fringe ideas as moderate.'
    },
    query: '"Overton window" Joseph Overton policy acceptability'
  },
  {
    id: 'two-generals-problem',
    tag: 'strategy',
    title: { zh: '兩將軍問題', en: 'Two Generals’ Problem' },
    origin: { zh: '分散系統 · 1975 · Akkoyunlu et al.', en: 'Distributed Systems · 1975 · Akkoyunlu et al.' },
    bullet: {
      zh: '在會掉包的通訊渠道上，兩個將軍永遠無法百分之百確定「對方也確定我知道要進攻了」。',
      en: 'Over an unreliable link, two parties can never reach 100% certainty that both know the other agreed to attack.'
    },
    edge: {
      zh: '完美共同知識在有雜訊的世界裡數學上不存在；實務只能靠風險容忍度停手。',
      en: 'Perfect common knowledge is mathematically impossible; systems trade certainty for pragmatism.'
    },
    query: '"Two Generals Problem" common knowledge unreliable channel'
  },
  {
    id: 'ringelmann-effect',
    tag: 'strategy',
    title: { zh: '林格曼效應', en: 'Ringelmann Effect' },
    origin: { zh: '團隊協作 · 1913 · Max Ringelmann', en: 'Psychology · 1913 · Max Ringelmann' },
    bullet: {
      zh: '拔河隊每多一個人，每人出力的平均拉力就往下掉一截，同時混進了溝通損耗與心理偷懶。',
      en: 'As a group grows, average individual output falls due to coordination drag and diffused personal responsibility.'
    },
    edge: {
      zh: '兩個人拉不到兩倍，八個人拉繩時每人出力可能掉到只剩一半。',
      en: 'In rope-pulling tests, eight tuggers pulled near half their solo force each.'
    },
    query: '"Ringelmann effect" social loafing coordination loss'
  },
  // --- PROBABILITY (17) ---
  {
    id: 'berksons-paradox',
    tag: 'probability',
    title: { zh: '伯克森悖論', en: "Berkson's Paradox" },
    origin: { zh: '選擇偏差 · 1946 · Joseph Berkson', en: 'Statistics · 1946 · Joseph Berkson' },
    bullet: {
      zh: '原本毫無關係的兩個優點，只要同時拿來做錄取門檻，在入選樣本裡就會偽裝成「強烈負相關」。',
      en: 'Two unrelated traits appear negatively correlated inside a sample filtered by having at least one of them.'
    },
    edge: {
      zh: '所以才會有「聰明的不好看、好看的不聰明」錯覺——普通又不好看的根本不在候選池裡。',
      en: 'Explains why “talented and kind rarely overlap”: those lacking both never enter the pool.'
    },
    query: '"Berkson\'s paradox" collider bias selection effect'
  },
  {
    id: 'simpsons-paradox',
    tag: 'probability',
    title: { zh: '辛普森悖論', en: "Simpson's Paradox" },
    origin: { zh: '統計混淆 · 1951 · Edward H. Simpson', en: 'Statistics · 1951 · Edward H. Simpson' },
    bullet: {
      zh: '在每個分組裡都勝出的方案，把全部資料直接相加之後，總勝率卻可能徹底逆轉輸給對手。',
      en: 'A trend that holds inside every subgroup can flip completely once the subgroups are pooled together.'
    },
    edge: {
      zh: '背後藏著混淆變數與樣本權重偏移；不能靠盲目看「總計」或「分組」，得先畫因果圖。',
      en: 'Lurking confounders shift subgroup weights—causal structure decides which slice is right.'
    },
    query: '"Simpson\'s paradox" confounding variable causal DAG'
  },
  {
    id: 'base-rate-fallacy',
    tag: 'probability',
    title: { zh: '基率謬誤', en: 'Base Rate Fallacy' },
    origin: { zh: '貝氏直覺 · 1973 · Tversky & Kahneman', en: 'Probability · 1973 · Tversky & Kahneman' },
    bullet: {
      zh: '人容易被生動鮮明的個案或檢驗準確率迷住，卻徹底忘記那件事原本的發生機率有多稀少。',
      en: 'Vivid details and flashy test accuracy hijack attention while ignoring how rare the underlying event actually is.'
    },
    edge: {
      zh: '99% 準確的篩檢用在千分之一的罕病上，陽性結果裡其實超過九成是假陽性。',
      en: 'A 99% accurate screen for a 1-in-1000 condition produces mostly false positives.'
    },
    query: '"base rate fallacy" Bayesian neglect false positive'
  },
  {
    id: 'regression-to-mean',
    tag: 'probability',
    title: { zh: '迴歸均值', en: 'Regression to the Mean' },
    origin: { zh: '統計現象 · 1886 · Francis Galton', en: 'Statistics · 1886 · Francis Galton' },
    bullet: {
      zh: '一次極端的表現，下一次通常會自動往平均值靠攏——不需要任何表揚、處罰或神祕介入。',
      en: 'An extreme result is usually followed by a more ordinary one purely through chance, with zero intervention needed.'
    },
    edge: {
      zh: '飛行員表現超好被稱讚後下滑、表現極差被罵後進步，常被誤判成「責罵比鼓勵有用」。',
      en: 'Makes punishment look effective and praise look harmful when luck simply resets.'
    },
    query: '"regression to the mean" Galton flight instructor Kahneman'
  },
  {
    id: 'ergodicity',
    tag: 'probability',
    title: { zh: '遍歷性陷阱', en: 'Ergodicity Trap' },
    origin: { zh: '機率物理 · Ole Peters · 統計力學', en: 'Probability · Ole Peters · Statistical Physics' },
    bullet: {
      zh: '「一百個人各賭一次的平均報酬」不等於「你一個人連續賭一百次的命運」——只要有歸零出局，期望值就救不了你。',
      en: 'The average outcome across 100 people playing once is not the outcome of one person playing 100 times when ruin is possible.'
    },
    edge: {
      zh: '俄羅斯輪盤的群體期望值很漂亮，時間序列上的存活率卻是指數歸零。',
      en: 'Ensemble averages ignore absorbing barriers like bankruptcy or death.'
    },
    query: '"ergodicity economics" Ole Peters ensemble vs time average'
  },
  {
    id: 'kelly-criterion',
    tag: 'probability',
    title: { zh: '凱利準則', en: 'Kelly Criterion' },
    origin: { zh: '資訊論與下注 · 1956 · John L. Kelly Jr.', en: 'Probability · 1956 · John L. Kelly Jr.' },
    bullet: {
      zh: '就算勝率站在你這邊，押得太重也會在波動裡爆倉；長期複利最快的是押注精確比例，超過雙倍反而穩賠。',
      en: 'Even with a positive edge, overbetting wrecks compounding—past twice the optimal fraction, long-run growth turns negative.'
    },
    edge: {
      zh: '實務幾乎永遠打折使用（半凱利），因為你根本不確定真實機率有沒有估錯。',
      en: 'Practitioners use fractional Kelly to absorb errors in estimated probabilities.'
    },
    query: '"Kelly criterion" geometric growth overbetting fractional'
  },
  {
    id: 'secretary-problem',
    tag: 'probability',
    title: { zh: '秘書問題／37% 法則', en: 'Secretary Problem (37% Rule)' },
    origin: { zh: '最佳停止 · 1960 · Martin Gardner', en: 'Probability · 1960 · Martin Gardner' },
    bullet: {
      zh: '無法回頭的單向挑選裡，最優策略是先看前 37%（1/e）純粹建立標竿、一律不簽，接著遇到第一個打破紀錄的人就出手。',
      en: 'When choices cannot be revisited, inspect the first 37% (1/e) purely to set the bar, then take the first option that beats them all.'
    },
    edge: {
      zh: '它追求的是「押中唯一第一名」，若目標改成「平均品質不錯」則應提早停手。',
      en: 'Optimizes picking the single best, not maximizing average payoff.'
    },
    query: '"secretary problem" optimal stopping 37% rule 1/e'
  },
  {
    id: 'inspection-paradox',
    tag: 'probability',
    title: { zh: '抽樣檢查悖論／等車悖論', en: 'Inspection Paradox' },
    origin: { zh: '更新過程 · 機率論經典', en: 'Probability · Renewal Theory' },
    bullet: {
      zh: '明明公車平均每十分鐘一班，你隨機走到站牌平均等車時間卻往往超過五分鐘——因為長間隔本來就更容易「撞上你」。',
      en: 'Even if buses average ten minutes apart, random arrivals wait longer than five because wider gaps occupy more clock time.'
    },
    edge: {
      zh: '同樣的原理也讓隨機問到的學生覺得「我們班人數比學校平均大」。',
      en: 'Also explains why sampled students sit in larger-than-average classes.'
    },
    query: '"inspection paradox" waiting time bus renewal theory'
  },
  {
    id: 'friendship-paradox',
    tag: 'probability',
    title: { zh: '友誼悖論', en: 'Friendship Paradox' },
    origin: { zh: '網路科學 · 1991 · Scott Feld', en: 'Networks · 1991 · Scott Feld' },
    bullet: {
      zh: '在任何社群網路裡，大多數人的朋友平均起來都比自己朋友更多——不是你人緣差，而是人脈王被重複計算了。',
      en: 'Most people have fewer friends than their friends do, purely because highly connected hubs appear in far more friend lists.'
    },
    edge: {
      zh: '流行病早期預警也利用它：隨機挑一群人的朋友追蹤，比追蹤本人更早偵測擴散。',
      en: 'Epidemiologists exploit it to detect outbreaks earlier via random friends.'
    },
    query: '"friendship paradox" Scott Feld network degree bias'
  },
  {
    id: 'birthday-paradox',
    tag: 'probability',
    title: { zh: '生日悖論', en: 'Birthday Paradox' },
    origin: { zh: '組合機率 · 1939 · Richard von Mises', en: 'Probability · 1939 · Richard von Mises' },
    bullet: {
      zh: '房間裡只要 23 個人，就有一半機率撞生日——人腦誤算了「跟我同天」，真正的變數是所有「兩兩配對數」。',
      en: 'Just 23 people give a 50% chance of a shared birthday because pairings grow quadratically, not linearly with headcount.'
    },
    edge: {
      zh: '23 個人其實已經產生 253 對配對，直覺卻一直停在 22 次比較。',
      en: '23 people create 253 pairs; intuition stubbornly thinks of only 22.'
    },
    query: '"birthday paradox" collision probability hash attack'
  },
  {
    id: 'turkey-problem',
    tag: 'probability',
    title: { zh: '歸納火雞問題', en: 'Problem of the Inductivist Turkey' },
    origin: { zh: '歸納限制 · 1912 · Bertrand Russell', en: 'Probability · 1912 · Bertrand Russell' },
    bullet: {
      zh: '連續一千天準時被餵食的火雞，數據最充足、信心最爆棚的那一刻，正好是感恩節前一晚。',
      en: 'A turkey fed faithfully for 1,000 straight days hits peak statistical confidence right on the eve of Thanksgiving.'
    },
    edge: {
      zh: '過去完全沒有爆發過的風險，從「安全紀錄」看起來永遠像零風險。',
      en: 'Absence of past shock systematically masquerades as structural safety.'
    },
    query: '"inductivist turkey" Bertrand Russell Nassim Taleb'
  },
  {
    id: 'texas-sharpshooter',
    tag: 'probability',
    title: { zh: '德州神槍手謬誤', en: 'Texas Sharpshooter Fallacy' },
    origin: { zh: '統計謬誤 · 1970s 統計學通稱', en: 'Statistics · 1970s · Multiple Comparisons' },
    bullet: {
      zh: '先對穀倉牆壁隨便開一百槍，再拿粉筆繞著彈孔最密的那一坨畫靶心，然後宣布自己是百發百中。',
      en: 'Fire blindly at a barn, paint the bullseye around the tightest cluster of holes, then boast about your marksmanship.'
    },
    edge: {
      zh: '先看結果再訂假設，任何雜訊大樣本裡都能挖出「顯著到驚人」的巧合。',
      en: 'Post-hoc hypothesis picking manufactures significance out of pure variance.'
    },
    query: '"Texas sharpshooter fallacy" clustering illusion post-hoc'
  },
  {
    id: 'benfords-law',
    tag: 'probability',
    title: { zh: '班佛定律', en: "Benford's Law" },
    origin: { zh: '數字分佈 · 1938 · Frank Benford', en: 'Statistics · 1938 · Frank Benford' },
    bullet: {
      zh: '跨多個數量級的自然與財務資料，首位數字是「1」的機率約三成，不是均勻九分之一；靠人手編造的假帳最先在此露餡。',
      en: 'Across multi-scale real-world datasets, leading digit 1 occurs ~30% of the time—exposing fabricated numbers tuned by human intuition.'
    },
    edge: {
      zh: '僅適用於橫跨多個數量級、無人工上限限制的乘法過程資料（如帳目、城市人口）。',
      en: 'Holds for scale-invariant spanning data, not bounded ranges like adult heights.'
    },
    query: '"Benford\'s law" first-digit fraud detection forensics'
  },
  {
    id: 'p-hacking',
    tag: 'probability',
    title: { zh: 'P 值操控', en: 'P-Hacking' },
    origin: { zh: '研究方法 · 2011 · Simmons et al.', en: 'Methodology · 2011 · Simmons, Nelson & Simonsohn' },
    bullet: {
      zh: '反覆換分組、刪離群值、偷看結果再決定要不要收樣，就能把純隨機雜訊逼出 p < 0.05 的漂亮論文。',
      en: 'Trying twenty analyses and publishing only the one that crosses p < 0.05 turns pure noise into a publishable false positive.'
    },
    edge: {
      zh: '預先註冊分析計畫（Preregistration）的存在，就是把靶心鎖在開槍之前。',
      en: 'Preregistration forces the bullseye to be drawn before the shot is fired.'
    },
    query: '"p-hacking" false-positive psychology Simmons 2011'
  },
  {
    id: 'ellsberg-paradox',
    tag: 'probability',
    title: { zh: '艾爾斯伯格悖論', en: 'Ellsberg Paradox' },
    origin: { zh: '模糊規避 · 1961 · Daniel Ellsberg', en: 'Decision · 1961 · Daniel Ellsberg' },
    bullet: {
      zh: '人寧可承擔「已知爛機率」的風險，也極度排斥「機率完全未知」的模糊，甚至為此甘願違反最基本的數學一致性。',
      en: 'People dislike unknown odds far more than known bad odds, willingly violating expected-utility coherence to dodge ambiguity.'
    },
    edge: {
      zh: '風險（Risk）可以計算機率；模糊／不確定性（Ambiguity）連分佈形狀都不清楚。',
      en: 'Risk puts numbers on odds; ambiguity hides the distribution itself.'
    },
    query: '"Ellsberg paradox" ambiguity aversion Knightian uncertainty'
  },
  {
    id: 'st-petersburg-paradox',
    tag: 'probability',
    title: { zh: '聖彼得堡悖論', en: 'St. Petersburg Paradox' },
    origin: { zh: '效用理論 · 1738 · Daniel Bernoulli', en: 'Probability · 1738 · Daniel Bernoulli' },
    bullet: {
      zh: '數學期望值無窮大的擲硬幣賭局，卻幾乎沒人願意花超過幾十塊去玩——因為「多一塊錢的價值」隨財富遞減。',
      en: 'A coin-flip game with infinite expected payoff attracts modest bids because marginal utility falls as wealth grows.'
    },
    edge: {
      zh: '伯努利藉此提出對數效用：真正驅動決策的是效用期望值，不是帳面金額。',
      en: 'Drove Bernoulli to separate expected dollar value from expected utility.'
    },
    query: '"St. Petersburg paradox" Daniel Bernoulli marginal utility'
  },
  {
    id: 'cromwells-rule',
    tag: 'probability',
    title: { zh: '克倫威爾法則', en: "Cromwell's Rule" },
    origin: { zh: '貝氏推論 · 1985 · Dennis Lindley', en: 'Probability · 1985 · Dennis Lindley' },
    bullet: {
      zh: '除非邏輯上不可能，永遠別把先驗機率寫死成 0 或 1——因為貝氏公式裡，再多證據也救不回被你歸零的可能性。',
      en: 'Never assign a prior probability of exactly 0 or 1 to anything empirically possible—no future evidence can ever update it.'
    },
    edge: {
      zh: '在乘法的更新規則裡，絕對自信等於永久失明。',
      en: 'In multiplicative updating, absolute certainty creates permanent blindness.'
    },
    query: '"Cromwell\'s rule" Bayesian prior zero Dennis Lindley'
  },

  // --- EPISTEMOLOGY (17) ---
  {
    id: 'map-is-not-the-territory',
    tag: 'epistemology',
    title: { zh: '地圖不是疆域', en: 'The Map Is Not the Territory' },
    origin: { zh: '語義與建模 · 1931 · Alfred Korzybski', en: 'Epistemology · 1931 · Alfred Korzybski' },
    bullet: {
      zh: '任何模型都是為了某種目的刻意丟掉細節後的壓縮檔；如果地圖跟土地一比一完全相同，它就毫無用處了。',
      en: 'Every model is a lossy compression built for a purpose; confusing the tidy diagram with messy reality guarantees surprise.'
    },
    edge: {
      zh: '問題不是地圖會漏掉東西，而是我們忘了自己正低頭看著壓縮過的紙。',
      en: 'Errors strike when we forget what the abstraction deliberately left out.'
    },
    query: '"map is not the territory" Alfred Korzybski abstraction'
  },
  {
    id: 'hanlons-razor',
    tag: 'epistemology',
    title: { zh: '漢隆剃刀', en: "Hanlon's Razor" },
    origin: { zh: '啟發判準 · 1980 · Robert J. Hanlon', en: 'Epistemology · 1980 · Robert J. Hanlon' },
    bullet: {
      zh: '能用愚蠢、疏忽或溝通斷裂解釋的事，別急著歸咎於蓄意惡意。',
      en: 'Never attribute to malice that which is adequately explained by stupidity, oversight, or misalignment.'
    },
    edge: {
      zh: '邊界條件：這把剃刀只管優先序，不等於「世上不存在真正的惡意與系統性算計」。',
      en: 'A starting heuristic, not a license to ignore real bad faith when incentives prove it.'
    },
    query: '"Hanlon\'s razor" malice incompetence heuristic'
  },
  {
    id: 'occams-razor',
    tag: 'epistemology',
    title: { zh: '奧坎剃刀', en: "Occam's Razor" },
    origin: { zh: '科學哲學 · 14 世紀 · William of Ockham', en: 'Philosophy · 14th c. · William of Ockham' },
    bullet: {
      zh: '兩套假說解釋力一樣強時，優先選額外假設最少的那一套。',
      en: 'Among competing hypotheses that explain the evidence equally well, prefer the one with the fewest extra assumptions.'
    },
    edge: {
      zh: '它不是保證「世界永遠簡單」，而是降低自由參數過多造成的過度擬合。',
      en: 'Not a claim that reality is simple, but a guard against overfitting.'
    },
    query: '"Occam\'s razor" parsimony Solomonoff induction'
  },
  {
    id: 'brandolinis-law',
    tag: 'epistemology',
    title: { zh: '布蘭多里尼定律', en: "Brandolini's Law" },
    origin: { zh: '資訊不對稱 · 2013 · Alberto Brandolini', en: 'Epistemology · 2013 · Alberto Brandolini' },
    bullet: {
      zh: '反駁一句胡說八道所需要消耗的能量，永遠比隨口製造那句胡說八道高出一個數量級。',
      en: 'The energy needed to refute bullshit is an order of magnitude larger than the energy needed to produce it.'
    },
    edge: {
      zh: '這叫「胡說八道不對稱原則」；所以公開澄清常追不上造謠速度。',
      en: 'Asymmetric cost makes rapid rumor propagation structurally favored over verification.'
    },
    query: '"Brandolini\'s law" bullshit asymmetry principle'
  },
  {
    id: 'sayres-law',
    tag: 'epistemology',
    title: { zh: '賽爾定律', en: "Sayre's Law" },
    origin: { zh: '組織觀察 · 1950s · Wallace Sayre', en: 'Academia · 1950s · Wallace Sayre' },
    bullet: {
      zh: '任何領域的爭鬥之所以如此兇狠，正是因為實際賭注小得可憐。',
      en: 'In any dispute, the intensity of feeling is inversely proportional to the value of the stakes at issue.'
    },
    edge: {
      zh: '實質利益夠大的談判通常冷靜算帳；沒價值的符號戰爭才靠情緒燒盡全場。',
      en: 'High stakes incentivize bargaining; low stakes invite pure status combat.'
    },
    query: '"Sayre\'s law" academic politics stakes inverse'
  },
  {
    id: 'sturgeons-law',
    tag: 'epistemology',
    title: { zh: '史特金定律', en: "Sturgeon's Law" },
    origin: { zh: '品質基準 · 1957 · Theodore Sturgeon', en: 'Criticism · 1957 · Theodore Sturgeon' },
    bullet: {
      zh: '無論哪個領域的作品，九成都是平庸雜質——不是你選的領域特別爛，是「篩選率本來就是這麼殘酷」。',
      en: 'Ninety percent of everything is crud—not just in the genre you dislike, but across every creative and technical field.'
    },
    edge: {
      zh: '比較當代全部作品與歷史留下的前 1%，是另一種隱形的倖存者偏差。',
      en: 'Comparing today’s raw output to history’s surviving top 1% skews every judgment.'
    },
    query: '"Sturgeon\'s law" ninety percent crud 1957'
  },
  {
    id: 'motte-and-bailey',
    tag: 'epistemology',
    title: { zh: '堡壘—外城謬誤', en: 'Motte-and-Bailey Fallacy' },
    origin: { zh: '論證結構 · 2005 · Nicholas Shackel', en: 'Rhetoric · 2005 · Nicholas Shackel' },
    bullet: {
      zh: '平常在肥沃的「外城」推銷極具爭議的誇大主張，一被質疑就立刻退回「沒人會反對的廢話堡壘」，等風頭過了再溜出來。',
      en: 'Push a bold, controversial claim when safe; when challenged, retreat to a trivial defensible platitude—then act as if both were proven.'
    },
    edge: {
      zh: '拆解法：要求對方用單一穩定命題站住腳，別讓他偷換防線。',
      en: 'Counter by pinning down whether the claim being defended matches the one used.'
    },
    query: '"motte-and-bailey fallacy" Nicholas Shackel'
  },
  {
    id: 'epistemic-trespassing',
    tag: 'epistemology',
    title: { zh: '認識論越界', en: 'Epistemic Trespassing' },
    origin: { zh: '當代哲學 · 2019 · Nathan Ballantyne', en: 'Epistemology · 2019 · Nathan Ballantyne' },
    bullet: {
      zh: '在自己領域拿滿分的大師，往往拿同樣的語氣自信滿滿地跨進陌生學科下判決，渾然不知自己缺乏基礎證據能力。',
      en: 'Experts in one domain confidently pass judgment on unrelated fields where they lack the training to weigh evidence.'
    },
    edge: {
      zh: '諾貝爾獎症候群正是它的極端版本：頂尖權威最容易忽略自己已走到邊界外。',
      en: 'Nobel disease is the textbook extreme: high status masks lost domain competence.'
    },
    query: '"epistemic trespassing" Nathan Ballantyne 2019'
  },
  {
    id: 'duhem-quine-thesis',
    tag: 'epistemology',
    title: { zh: '迪昂—奎因論題', en: 'Duhem–Quine Thesis' },
    origin: { zh: '科學哲學 · 1906/1951 · Duhem & Quine', en: 'Philosophy · 1906/1951 · Duhem & Quine' },
    bullet: {
      zh: '任何一個假說都無法單獨受檢驗，它總是綁著一整串輔助假設；實驗失敗時，邏輯無法告訴你該怪主理論還是怪儀器。',
      en: 'No hypothesis is tested in isolation; every experiment binds auxiliary assumptions, so failure leaves ambiguity over what broke.'
    },
    edge: {
      zh: '這解釋了為何聰明學者可以靠不斷修補外圍設定，讓錯掉的理論多活好幾年。',
      en: 'Explains why dying paradigms survive by patching auxiliary assumptions.'
    },
    query: '"Duhem-Quine thesis" underdetermination auxiliary hypotheses'
  },
  {
    id: 'falsifiability',
    tag: 'epistemology',
    title: { zh: '可證偽性', en: 'Falsifiability' },
    origin: { zh: '科學判準 · 1934 · Karl Popper', en: 'Philosophy · 1934 · Karl Popper' },
    bullet: {
      zh: '一個「不管發生什麼事都解釋得通」的理論，資訊含量恰好是零；真正有重量的主張得先敢講出「什麼結果會證明我錯」。',
      en: 'A theory that explains every possible outcome explains nothing; scientific claims must expose a condition that could prove them wrong.'
    },
    edge: {
      zh: '說得越多「永遠不會輸」，反而越靠近不可檢驗的封閉套套邏輯。',
      en: 'Unfalsifiable doctrines stay invulnerable precisely by saying nothing risky.'
    },
    query: '"falsifiability" Karl Popper demarcation problem'
  },
  {
    id: 'godels-incompleteness',
    tag: 'epistemology',
    title: { zh: '哥德爾不完備定理', en: "Gödel's Incompleteness Theorems" },
    origin: { zh: '數理邏輯 · 1931 · Kurt Gödel', en: 'Logic · 1931 · Kurt Gödel' },
    bullet: {
      zh: '任何複雜到能做基礎算術且自洽的形式系統，必然存在「系統內永遠證不到、但確實為真」的命題。',
      en: 'Any consistent formal system rich enough for basic arithmetic contains true statements it can never prove within itself.'
    },
    edge: {
      zh: '更別把它過度浪漫化成雞湯：它嚴格談的是形式公理系統，不是人類靈魂萬能定理。',
      en: 'Strictly applies to formal axiomatic systems—avoid sloppy pop-metaphor leaps.'
    },
    query: '"Godel incompleteness theorems" formal systems consistency'
  },
  {
    id: 'humes-guillotine',
    tag: 'epistemology',
    title: { zh: '休謨斷頭台', en: "Hume's Guillotine (Is–Ought)" },
    origin: { zh: '倫理哲學 · 1739 · David Hume', en: 'Philosophy · 1739 · David Hume' },
    bullet: {
      zh: '你無法單憑「世界目前是這樣」的事實前提，純靠邏輯推導出「所以我們應該這樣」的價值結論。',
      en: 'You cannot logically derive an “ought” purely from an “is” without smuggling in a hidden value premise.'
    },
    edge: {
      zh: '「自然界本來就如此」最多只告訴你發生過什麼，不自動發行道德許可證。',
      en: 'Appealing to nature describes frequency, never moral legitimacy.'
    },
    query: '"is-ought problem" Hume\'s guillotine naturalistic fallacy'
  },
  {
    id: 'munchhausen-trilemma',
    tag: 'epistemology',
    title: { zh: '明希豪森三難困境', en: 'Münchhausen Trilemma' },
    origin: { zh: '知識基礎 · 1968 · Hans Albert', en: 'Epistemology · 1968 · Hans Albert' },
    bullet: {
      zh: '追問「你怎麼確定這是真的」追到底，任何證成只剩三條路：無窮倒退、循環論證，或乾脆在某條公理處喊停。',
      en: 'Push justification far enough and every belief ends in one of three dead ends: infinite regress, circularity, or dogmatic axiom.'
    },
    edge: {
      zh: '真正誠實的知識體系不是消滅前提，而是明確標出「哪幾條是暫時拿來當支點的」。',
      en: 'Honest models mark their starting assumptions instead of pretending they have none.'
    },
    query: '"Munchhausen trilemma" Agrippa Hans Albert justification'
  },
  {
    id: 'russells-teapot',
    tag: 'epistemology',
    title: { zh: '羅素的茶壺', en: "Russell's Teapot" },
    origin: { zh: '舉證責任 · 1952 · Bertrand Russell', en: 'Logic · 1952 · Bertrand Russell' },
    bullet: {
      zh: '舉證責任在提出不可檢驗主張的人身上，不在拒絕相信它的人身上。',
      en: 'The burden of proof lies with the person making an unfalsifiable claim, not with everyone else to disprove it.'
    },
    edge: {
      zh: '如果有人宣稱火星軌道上有個肉眼看不見的瓷茶壺，旁人沒義務自證它不存在。',
      en: 'Asserting a tiny orbiting china teapot shifts zero duty onto skeptics.'
    },
    query: '"Russell\'s teapot" burden of proof unfalsifiable claim'
  },
  {
    id: 'steelmanning',
    tag: 'epistemology',
    title: { zh: '鋼鐵人論證', en: 'Steelmanning' },
    origin: { zh: '辯證原則 · 慈善原則延伸', en: 'Rhetoric · Principle of Charity' },
    bullet: {
      zh: '反駁之前，先把對手的論點重構成「比他自己講的還強、連他本人聽完都點頭承認」的版本，再動手檢驗。',
      en: 'Before attacking a rival view, rebuild it into its strongest plausible form—one its own advocate would endorse.'
    },
    edge: {
      zh: '打爆稻草人只帶來多巴胺；打通鋼鐵人才真正更新你的認知模型。',
      en: 'Defeating straw men buys comfort; confronting steel men updates reality models.'
    },
    query: '"steelmanning" principle of charity Donald Davidson'
  },
  {
    id: 'sorites-paradox',
    tag: 'epistemology',
    title: { zh: '沙堆悖論', en: 'Sorites Paradox' },
    origin: { zh: '模糊邊界 · 公元前 4 世紀 · Eubulides', en: 'Logic · 4th c. BCE · Eubulides' },
    bullet: {
      zh: '從沙堆拿走一粒沙它仍是沙堆；但把這個微不足道的「不差這一點」重複一萬次，整座沙堆就消失了。',
      en: 'Removing one grain never unmakes a heap, yet repeating that harmless step ten thousand times erases the heap entirely.'
    },
    edge: {
      zh: '模糊定義會在「連續滑坡」裡悄悄吃掉邊界——技術債與標準鬆動皆然。',
      en: 'Vague boundaries conceal incremental erosion across codebases, budgets, and norms.'
    },
    query: '"Sorites paradox" vagueness continuum fallacy'
  },
  {
    id: 'ship-of-theseus',
    tag: 'epistemology',
    title: { zh: '忒修斯之船', en: 'Ship of Theseus' },
    origin: { zh: '認同悖論 · 公元 1 世紀 · Plutarch', en: 'Philosophy · c. 1st c. CE · Plutarch' },
    bullet: {
      zh: '把木船的每一塊木板逐一換新後，它還是原來那艘船嗎？如果另一邊拿拆下來的舊板再拼一艘呢？',
      en: 'If every plank of a ship is gradually replaced, is it still the same ship—especially if the old planks are reassembled elsewhere?'
    },
    edge: {
      zh: '「同一個東西」其實不是物件屬性，而是我們方便追蹤關係的語言標籤。',
      en: 'Identity is a convenient continuity label, not a physical particle inside an object.'
    },
    query: '"Ship of Theseus" identity over time Plutarch'
  },

  // --- COMPLEXITY (17) ---
  {
    id: 'antifragility',
    tag: 'complexity',
    title: { zh: '反脆弱', en: 'Antifragility' },
    origin: { zh: '風險哲學 · 2012 · Nassim Nicholas Taleb', en: 'Complexity · 2012 · Nassim Nicholas Taleb' },
    bullet: {
      zh: '強韌只是在衝擊下勉強不動；反脆弱的系統則需要適度的波動、壓力與小錯誤，才能把自己越練越強。',
      en: 'Resilience resists shocks and stays the same; antifragility actively gains strength from volatility, stress, and small errors.'
    },
    edge: {
      zh: '代價是別過度追求「完全無波動」——長期抽掉壓力反而把強健組織養脆。',
      en: 'Suppressing every small stressor starves adaptation and builds fragile debt.'
    },
    query: '"antifragile" convexity volatility Taleb 2012'
  },
  {
    id: 'lindy-effect',
    tag: 'complexity',
    title: { zh: '林迪效應', en: 'Lindy Effect' },
    origin: { zh: '存活期望 · 1964/1982 · Goldman & Mandelbrot', en: 'Complexity · 1964/1982 · Goldman & Mandelbrot' },
    bullet: {
      zh: '對「不會腐敗的非生命概念」（書、技術協定、思想），它已經活得越久，預期壽命反而還剩越長。',
      en: 'For non-perishable ideas, books, and technologies, every extra year survived lengthens expected remaining life.'
    },
    edge: {
      zh: '僅適用於無老化機制的冪律分佈；對人與機器等會損耗的實體則完全相反。',
      en: 'Holds for non-aging concepts; biological bodies age the opposite way.'
    },
    query: '"Lindy effect" Mandelbrot Taleb non-perishable power law'
  },
  {
    id: 'fat-tails',
    tag: 'complexity',
    title: { zh: '厚尾分佈／黑天鵝', en: 'Fat Tails (Extremistan)' },
    origin: { zh: '極端機率 · 1963/2007 · Mandelbrot & Taleb', en: 'Complexity · 1963/2007 · Mandelbrot & Taleb' },
    bullet: {
      zh: '在金融、流行病與網路影響力這類厚尾世界裡，一筆極端樣本就足以壓過其餘一萬筆正常觀測的總和。',
      en: 'In fat-tailed domains like finance or contagion, a single extreme event swamps the sum of ten thousand ordinary days.'
    },
    edge: {
      zh: '拿溫順的常態分佈標準差去預測厚尾系統，本質上是拿量尺量地震。',
      en: 'Applying bell-curve variance to power-law risks systematically blindsides survival.'
    },
    query: '"fat tail" power law Extremistan Mandelbrot Taleb'
  },
  {
    id: 'butterfly-effect',
    tag: 'complexity',
    title: { zh: '蝴蝶效應', en: 'Butterfly Effect' },
    origin: { zh: '混沌理論 · 1963 · Edward Lorenz', en: 'Chaos · 1963 · Edward Lorenz' },
    bullet: {
      zh: '確定性不等於可預測性：哪怕規則完全寫死、零隨機性，只要對初始條件極度敏感，微差就會隨時間指數放大。',
      en: 'Determinism does not yield predictability: tiny rounding gaps in initial state diverge exponentially across nonlinear steps.'
    },
    edge: {
      zh: '勞倫茲只是把電腦裡的 0.506127 截短成 0.506，重跑後天氣軌跡就面目全非。',
      en: 'Rounding 0.506127 to 0.506 completely scrambled Lorenz’s simulated weather.'
    },
    query: '"butterfly effect" Edward Lorenz sensitive dependence'
  },
  {
    id: 'self-organized-criticality',
    tag: 'complexity',
    title: { zh: '自組織臨界性', en: 'Self-Organized Criticality' },
    origin: { zh: '複雜系統 · 1987 · Bak, Tang & Wiesenfeld', en: 'Complexity · 1987 · Bak, Tang & Wiesenfeld' },
    bullet: {
      zh: '沙堆每加一粒大多無事，偶爾卻會觸發崩塌；系統自己演化到臨界邊緣，不需要特別巨災也能引發大雪崩。',
      en: 'Complex systems naturally drift toward a knife-edge where an ordinary tiny nudge triggers avalanches of every size.'
    },
    edge: {
      zh: '當崩塌發生時，去抓「最後掉下來的那粒沙」當唯一主因，常常只是抓錯重點。',
      en: 'Blaming the final grain misses the stressed slope built up over thousands of turns.'
    },
    query: '"self-organized criticality" Bak Tang Wiesenfeld sandpile'
  },
  {
    id: 'percolation-threshold',
    tag: 'complexity',
    title: { zh: '滲透閾值', en: 'Percolation Threshold' },
    origin: { zh: '統計物理 · 1957 · Broadbent & Hammersley', en: 'Complexity · 1957 · Broadbent & Hammersley' },
    bullet: {
      zh: '森林密度、網路連線或謠言轉傳在閾值以下會安靜熄滅，一旦越過某個狹窄臨界點，就瞬間貫穿整張地圖。',
      en: 'Below a sharp connectivity threshold, fires and rumors die locally; just above it, they suddenly span the entire network.'
    },
    edge: {
      zh: '非線性相變讓「昨天還好好的」與「今天全面癱瘓」之間，只隔著幾個百分點。',
      en: 'A few extra percent of density flips localized isolation into global reach.'
    },
    query: '"percolation threshold" phase transition network spread'
  },
  {
    id: 'schelling-segregation',
    tag: 'complexity',
    title: { zh: '謝林隔離模型', en: 'Schelling Segregation Model' },
    origin: { zh: '湧現現象 · 1971 · Thomas Schelling', en: 'Complexity · 1971 · Thomas Schelling' },
    bullet: {
      zh: '就算每個人都完全接受跟不同群體當鄰居、只希望「至少三成跟自己像」，微小的偏好也會在互動後湧現出極端隔離。',
      en: 'Even mild individual tolerance—wanting merely 30% similar neighbors—iteratively cascades into stark macro-level segregation.'
    },
    edge: {
      zh: '巨觀的極端結構，未必代表每個微觀個體心裡都懷著同樣極端的意圖。',
      en: 'Extreme group patterns emerge without requiring extreme individual malice.'
    },
    query: '"Schelling segregation model" tipping emergence'
  },
  {
    id: 'feedback-delay',
    tag: 'complexity',
    title: { zh: '回饋延遲效應', en: 'Feedback Loop Delays' },
    origin: { zh: '系統動力 · 1961 · Jay Forrester', en: 'Systems · 1961 · Jay Forrester' },
    bullet: {
      zh: '洗澡水忽冷忽熱不是熱水器壞了，是你等不及延遲就猛轉龍頭；在長延遲系統裡，太積極干預只會放大震盪。',
      en: 'Over-correcting before delayed feedback arrives amplifies oscillation—turning a calm nudge into violent whiplash.'
    },
    edge: {
      zh: '啤酒遊戲裡的供應鏈牛鞭效應，完全出自「沒算進運送時間的焦慮補貨」。',
      en: 'The Beer Game bullwhip stems directly from reacting impatiently across lag.'
    },
    query: '"feedback loop delay" bullwhip effect Forrester Meadows'
  },
  {
    id: 'leverage-points',
    tag: 'complexity',
    title: { zh: '系統槓桿點', en: 'Leverage Points' },
    origin: { zh: '系統思考 · 1999 · Donella Meadows', en: 'Systems · 1999 · Donella Meadows' },
    bullet: {
      zh: '大家九成精力都在爭吵最無效的「參數數字」，真正能改寫系統命運的槓桿藏在資訊流、誘因規則與目標函數。',
      en: 'People fight hardest over weak tweaks like parameters, while real leverage lives in information flows, rules, and system goals.'
    },
    edge: {
      zh: '而且槓桿點常是反直覺的：拚命推它時，系統會先往你想不到的方向大力彈回去。',
      en: 'High leverage spots are often counterintuitive—pushed in the wrong sign, they backfire.'
    },
    query: '"Leverage Points" Places to Intervene Donella Meadows'
  },
  {
    id: 'fixes-that-fail',
    tag: 'complexity',
    title: { zh: '飲鴆止渴迴圈', en: 'Fixes That Fail' },
    origin: { zh: '系統原型 · 1990 · Peter Senge', en: 'Systems · 1990 · Peter Senge' },
    bullet: {
      zh: '急救補丁立刻壓住了表面症狀，卻悄悄埋下延遲的副作用，讓問題在幾個月後以兩倍規模重演。',
      en: 'A quick patch quiets visible symptoms fast while feeding a delayed side effect that returns the problem twice as strong.'
    },
    edge: {
      zh: '辨識特徵：同樣的救火行動隔一陣子就得重複，而且每次需要加更大劑量。',
      en: 'Signature: identical emergencies recur on a tighter cycle requiring bigger doses.'
    },
    query: '"fixes that fail" systems archetype Peter Senge'
  },
  {
    id: 'shifting-the-burden',
    tag: 'complexity',
    title: { zh: '轉嫁負擔結構', en: 'Shifting the Burden' },
    origin: { zh: '系統原型 · 1990 · Peter Senge', en: 'Systems · 1990 · Peter Senge' },
    bullet: {
      zh: '長期仰賴症狀止痛藥，不只遮蔽了病根，還會讓系統原本用來根治問題的免疫力徹底萎縮。',
      en: 'Habitual reliance on symptomatic relief actively atrophies the system’s fundamental capacity to solve the root cause.'
    },
    edge: {
      zh: '止痛方案越有效，越沒人願意承受修復底層能力時的陣痛期。',
      en: 'The better the painkiller works, the harder it becomes to endure root repair.'
    },
    query: '"shifting the burden" systems archetype atrophy'
  },
  {
    id: 'fitness-landscape',
    tag: 'complexity',
    title: { zh: '適應度地景／局部極大', en: 'Fitness Landscape & Local Optima' },
    origin: { zh: '演化論 · 1932 · Sewall Wright', en: 'Complexity · 1932 · Sewall Wright' },
    bullet: {
      zh: '只允許「每一步都比上一步更好」的爬山法，最終會把你永久困在一座矮小山頭，永遠跨不過低谷去到旁邊的珠穆朗瑪峰。',
      en: 'Strict step-by-step improvement traps you on the nearest small hill, unable to cross a valley toward a far taller peak.'
    },
    edge: {
      zh: '跳出局部最優的唯一方法是容許短期變差（模擬退火）或直接跳躍探索。',
      en: 'Escaping requires temporary dips (simulated annealing) or long-range jumps.'
    },
    query: '"fitness landscape" local optimum simulated annealing Wright'
  },
  {
    id: 'edge-of-chaos',
    tag: 'complexity',
    title: { zh: '混沌邊緣', en: 'Edge of Chaos' },
    origin: { zh: '複雜適應 · 1990 · Christopher Langton', en: 'Complexity · 1990 · Christopher Langton' },
    bullet: {
      zh: '太僵化的規則把系統凍成死水，太鬆散的隨機把系統炸成雜訊；學習與演化的算力剛好集中在兩者之間的狹窄邊界。',
      en: 'Too much order freezes adaptation; too much randomness erases memory. Rich adaptive computation thrives right on the phase boundary.'
    },
    edge: {
      zh: '這解釋了為什麼過度標準化與完全無紀律，最後都產不出長期韌性。',
      en: 'Both rigid bureaucracy and pure anarchy choke sustained adaptive learning.'
    },
    query: '"edge of chaos" Christopher Langton cellular automata'
  },
  {
    id: 'dunbars-number',
    tag: 'complexity',
    title: { zh: '鄧巴數', en: "Dunbar's Number" },
    origin: { zh: '演化人類學 · 1992 · Robin Dunbar', en: 'Networks · 1992 · Robin Dunbar' },
    bullet: {
      zh: '大腦認知頻寬自然限制了穩定互信的熟人上限約在 150 人左右；跨過這條線，組織靠的不再是臉孔，而是制度。',
      en: 'Cognitive limits cap stable, trust-based social ties around ~150; past that boundary, norms give way to formal bureaucracy.'
    },
    edge: {
      zh: '後續統計檢視提醒區間寬鬆得多，重點是「信任無法線性無痛擴張」的相變。',
      en: 'Exact count has wide confidence bounds; the real shift is informal to formal coordination.'
    },
    query: '"Dunbar\'s number" 150 Lindenfors replication critique'
  },
  {
    id: 'matthew-effect',
    tag: 'complexity',
    title: { zh: '馬太效應', en: 'Matthew Effect' },
    origin: { zh: '累積優勢 · 1968 · Robert K. Merton', en: 'Sociology · 1968 · Robert K. Merton' },
    bullet: {
      zh: '微小的早期領先會吸來更多資源、引用與曝光，讓差距透過正回饋滾成「勝者全拿」的懸殊分佈。',
      en: 'Early advantages draw disproportionate attention and resources, compounding tiny head starts into winner-take-most gaps.'
    },
    edge: {
      zh: '看到今天的龐大差距，不等於起始點的實力差距也同樣龐大。',
      en: 'Massive current gaps often reflect amplified path dependence, not initial merit.'
    },
    query: '"Matthew effect" Robert Merton preferential attachment'
  },
  {
    id: 'zipfs-law',
    tag: 'complexity',
    title: { zh: '齊夫定律', en: "Zipf's Law" },
    origin: { zh: '語言與城市 · 1935 · George Kingsley Zipf', en: 'Complexity · 1935 · George Kingsley Zipf' },
    bullet: {
      zh: '在自然語言詞頻與城市規模裡，排名第 n 名的規模大約只有第 1 名的 1/n；世界很少是平均分配的。',
      en: 'Across word frequencies and city populations, the nth-ranked item scales roughly as 1/n of the top item.'
    },
    edge: {
      zh: '意味著「抓住前幾大關鍵」與「長尾永遠稀釋」常是同一組生成機制的兩面。',
      en: 'Heavy concentration at the head and an endless sparse tail share one generator.'
    },
    query: '"Zipf\'s law" rank-size power law preferential attachment'
  },
  {
    id: 'overfitting',
    tag: 'complexity',
    title: { zh: '過度擬合', en: 'Overfitting' },
    origin: { zh: '統計學習 · 通用建模原則', en: 'Modeling · Bias–Variance Tradeoff' },
    bullet: {
      zh: '一個把過去資料背得一百分的模型，往往把歷史雜訊也一起當真理刻進去了；一旦遇上明天的新題目反而當場失靈。',
      en: 'A model that memorizes past data down to every quirk encodes noise as law—and falls apart on unseen future inputs.'
    },
    edge: {
      zh: '解法永遠是刻意保留「樣本外驗證」：歷史成績不算數，沒看過的考卷才算。',
      en: 'Only out-of-sample testing separates genuine signal from memorized noise.'
    },
    query: '"overfitting" bias-variance tradeoff out-of-sample'
  },

  // --- DECISION (17) ---
  {
    id: 'inversion',
    tag: 'decision',
    title: { zh: '逆向思維', en: 'Inversion' },
    origin: { zh: '數學與決策 · Carl Jacobi / Charlie Munger', en: 'Decision · Carl Jacobi / Charlie Munger' },
    bullet: {
      zh: '先別急著想怎麼保證大獲全勝，倒過來列清楚「哪些動作保證讓我完蛋」，然後穩定避開它們。',
      en: 'Rather than asking how to guarantee brilliance, list everything that guarantees ruin and systematically avoid it.'
    },
    edge: {
      zh: '很多複雜問題正面解很脆，反過來消滅已知致命傷卻意外地穩定有效。',
      en: 'Failure modes are usually far clearer and easier to enumerate than paths to genius.'
    },
    query: '"inversion" mental model "invert, always invert" Jacobi'
  },
  {
    id: 'via-negativa',
    tag: 'decision',
    title: { zh: '減法原則', en: 'Via Negativa' },
    origin: { zh: '決策哲學 · 古典傳統 · Taleb 推廣', en: 'Decision · Classical / Taleb 2012' },
    bullet: {
      zh: '比起再硬塞一套新方法或新規定，拿掉那個一直在扯後腿的干擾物，往往更便宜、副作用更少。',
      en: 'Improving a system by subtracting harmful layers beats piling on fragile new fixes and rules.'
    },
    edge: {
      zh: '我們更知道「什麼肯定有毒」，卻很少確定「哪顆補品真正有用」。',
      en: 'We know far more reliably what hurts than what genuinely helps.'
    },
    query: '"via negativa" subtraction bias Klotz Taleb'
  },
  {
    id: 'pre-mortem',
    tag: 'decision',
    title: { zh: '事前驗屍', en: 'Pre-Mortem' },
    origin: { zh: '風險預測 · 2007 · Gary Klein', en: 'Decision · 2007 · Gary Klein' },
    bullet: {
      zh: '開工前先假定「這件事半年後已經徹底慘敗」，請所有人直接寫下它怎麼死的——這個框架能瞬間解除樂觀審查。',
      en: 'Assume the project already failed catastrophically six months from now, then write the autopsy—lifting team self-censorship.'
    },
    edge: {
      zh: '實驗顯示「前瞻性後見之明」能讓抓出隱藏風險的能力提升約三成。',
      en: 'Prospective hindsight reliably sharpens detection of concrete failure causes.'
    },
    query: '"premortem" Gary Klein HBR prospective hindsight'
  },
  {
    id: 'cynefin-framework',
    tag: 'decision',
    title: { zh: 'Cynefin 情境框架', en: 'Cynefin Framework' },
    origin: { zh: '管理決策 · 1999 · Dave Snowden', en: 'Decision · 1999 · Dave Snowden' },
    bullet: {
      zh: '「明確、繁複、複雜、混亂」四種情境各有不同法則；最常見的慘劇是拿「標準 SOP」去套根本沒有重複因果的複雜問題。',
      en: 'Clear, complicated, complex, and chaotic domains demand distinct playbooks—applying rigid checklists to complex systems breaks them.'
    },
    edge: {
      zh: '複雜系統裡得先「小步探測」再反應，而不是先砸大錢做五年計畫書。',
      en: 'Complex problems call for safe-to-fail probes, not five-year master plans.'
    },
    query: '"Cynefin framework" Dave Snowden complex vs complicated'
  },
  {
    id: 'type-1-type-2-doors',
    tag: 'decision',
    title: { zh: '單向門與雙向門', en: 'One-Way vs Two-Way Doors' },
    origin: { zh: '決策速度 · 2015 · Jeff Bezos', en: 'Decision · 2015 · Jeff Bezos' },
    bullet: {
      zh: '九成決策其實是走過去還能回頭的雙向門；最大的拖累是用審查單向門核彈的流程，去卡住每一個可逆的小實驗。',
      en: 'Most decisions are reversible two-way doors; applying irreversible-decision bureaucracy to them kills speed without cutting risk.'
    },
    edge: {
      zh: '問的第一句不該是「完美了嗎」，而是「錯了能不能用小成本退回來」。',
      en: 'Sort by reversibility first: slow down for Type 1, move fast on Type 2.'
    },
    query: '"one-way door" "two-way door" Type 1 Type 2 decisions Bezos'
  },
  {
    id: 'margin-of-safety',
    tag: 'decision',
    title: { zh: '安全邊際', en: 'Margin of Safety' },
    origin: { zh: '工程與投資 · 1934 · Graham & Dodd', en: 'Decision · 1934 · Graham & Dodd' },
    bullet: {
      zh: '設計橋樑不按平均車重蓋，而是按估算上限再多加一倍；餘裕不是浪費，而是買給「你沒算到的錯」。',
      en: 'Build for far worse loads than your estimate predicts; slack is not waste—it pays for errors you cannot yet foresee.'
    },
    edge: {
      zh: '當排程與產能利用率被榨到 100%，一顆小石子就能讓整條系統卡死。',
      en: 'At 100% utilization, wait times explode toward infinity from minor shocks.'
    },
    query: '"margin of safety" Benjamin Graham engineering redundancy'
  },
  {
    id: 'barbell-strategy',
    tag: 'decision',
    title: { zh: '槓鈴策略', en: 'Barbell Strategy' },
    origin: { zh: '不對稱下注 · 2007 · Nassim Nicholas Taleb', en: 'Decision · 2007 · Nassim Nicholas Taleb' },
    bullet: {
      zh: '把絕大多數資源鎖在極端安全處，剩下一小塊放在極高上行賠率的試錯上，並徹底避開「假裝溫和、實則會爆」的中間地帶。',
      en: 'Hold almost everything ultra-safe and risk a small sliver on convex high-upside bets—skipping the vulnerable “moderate” middle.'
    },
    edge: {
      zh: '截斷左尾毀滅風險的同時，保留右尾爆發的不對稱可能性。',
      en: 'Hard-caps downside ruin while leaving upside open-ended.'
    },
    query: '"barbell strategy" Taleb asymmetric payoff convexity'
  },
  {
    id: 'skin-in-the-game',
    tag: 'decision',
    title: { zh: '切身利害', en: 'Skin in the Game' },
    origin: { zh: '責任對稱 · 2018 · Nassim Nicholas Taleb', en: 'Decision · 2018 · Nassim Nicholas Taleb' },
    bullet: {
      zh: '永遠先檢查給建議的人「猜錯時自己會不會痛」；賺了分紅、虧了免責的位置，最終會把風險全倒給別人。',
      en: 'Check whether an advisor actually bleeds if they are wrong; free upside with socialized downside breeds reckless advice.'
    },
    edge: {
      zh: '別光聽誰說什麼，要看他的資產負債表和後果綁在哪一邊。',
      en: 'Align incentives via real downside exposure rather than rhetorical sincerity.'
    },
    query: '"skin in the game" Taleb Bob Rubin trade asymmetry'
  },
  {
    id: 'optionality',
    tag: 'decision',
    title: { zh: '選擇權思維', en: 'Optionality' },
    origin: { zh: '實質選擇權 · 1977 · Stewart Myers', en: 'Decision · 1977 · Stewart Myers' },
    bullet: {
      zh: '在資訊還不完整的階段，「保留做決定的權利、同時不必背義務」本身就是一項隨不確定性升值的資產。',
      en: 'When uncertainty is high, the right—without obligation—to act later grows more valuable as volatility rises.'
    },
    edge: {
      zh: '波動越劇烈，越別急著把未來鎖死在單一不可逆的豪賭上。',
      en: 'Volatility rewards open exit ramps and penalizes premature lock-in.'
    },
    query: '"real options" optionality asymmetry Stewart Myers'
  },
  {
    id: 'bounded-rationality',
    tag: 'decision',
    title: { zh: '有限理性與滿意解', en: 'Bounded Rationality & Satisficing' },
    origin: { zh: '決策科學 · 1955 · Herbert A. Simon', en: 'Decision · 1955 · Herbert A. Simon' },
    bullet: {
      zh: '在真實世界裡搜尋與計算都要花錢；追求「全局最佳解」常虧死在時間上，設個清楚門檻抓到「夠好就停」才是理性。',
      en: 'Search and compute cost real time; chasing perfection loses to stopping at the first option crossing a sensible threshold.'
    },
    edge: {
      zh: '滿意解（Satisficing）不是隨便將就，而是把「思考成本」也正式算進總帳。',
      en: 'Satisficing optimizes total cost by pricing in decision time itself.'
    },
    query: '"bounded rationality" satisficing Herbert Simon 1955'
  },
  {
    id: 'planning-fallacy',
    tag: 'decision',
    title: { zh: '規劃謬誤', en: 'Planning Fallacy' },
    origin: { zh: '時間估算 · 1979 · Kahneman & Tversky', en: 'Decision · 1979 · Kahneman & Tversky' },
    bullet: {
      zh: '哪怕自己過去已經延期十次，這次估工期時大腦還是只看「一路順風的內部劇本」，忽略同類專案的真實歷史分布。',
      en: 'Even after ten late projects, people forecast from best-case inside scenarios instead of the outside historical distribution.'
    },
    edge: {
      zh: '解藥是「參考類預測」：查十個類似專案實際花了多久，別問工程師今天心情好不好。',
      en: 'Reference class forecasting swaps optimism for actual base-rate durations.'
    },
    query: '"planning fallacy" reference class forecasting Kahneman'
  },
  {
    id: 'hofstadters-law',
    tag: 'decision',
    title: { zh: '霍夫斯塔特定律', en: "Hofstadter's Law" },
    origin: { zh: '遞迴估算 · 1979 · Douglas Hofstadter', en: 'Decision · 1979 · Douglas Hofstadter' },
    bullet: {
      zh: '一件事實際花的時間，永遠比你預計的還要長——就算你已經把霍夫斯塔特定律也算進去了。',
      en: 'It always takes longer than you expect, even when you take into account Hofstadter’s Law.'
    },
    edge: {
      zh: '精準點破人類估算時程時的遞迴盲點：未知的未知不會乖乖配合緩衝比例。',
      en: 'Captures the recursive sting of unknown unknowns inside time estimates.'
    },
    query: '"Hofstadter\'s law" Godel Escher Bach 1979'
  },
  {
    id: 'sunk-cost-fallacy',
    tag: 'decision',
    title: { zh: '沉沒成本謬誤', en: 'Sunk Cost Fallacy' },
    origin: { zh: '行為經濟 · 1985 · Arkes & Blumer', en: 'Decision · 1985 · Arkes & Blumer' },
    bullet: {
      zh: '拿不回來的過去投入，在經濟上早已歸零；真正該進算式的只有「從此刻往後」的新增成本與報酬。',
      en: 'Unrecoverable past outlays are already gone; the only numbers that belong in the decision are future costs and payoffs.'
    },
    edge: {
      zh: '很多人不是沒算懂未來，而是受不了承認「剛才那筆錢白花了」。',
      en: 'Continuation often purchases delayed embarrassment rather than expected value.'
    },
    query: '"sunk cost fallacy" Arkes Blumer 1985 escalation'
  },
  {
    id: 'loss-aversion',
    tag: 'decision',
    title: { zh: '損失規避', en: 'Loss Aversion' },
    origin: { zh: '展望理論 · 1979 · Kahneman & Tversky', en: 'Decision · 1979 · Kahneman & Tversky' },
    bullet: {
      zh: '虧掉一塊錢的痛，通常大於賺到一塊錢的爽——這讓人在該止損時死撐，在該冒險時過度縮手。',
      en: 'Losing a dollar stings noticeably more than winning a dollar feels good, distorting risk tolerance around arbitrary reference points.'
    },
    edge: {
      zh: '近年複製研究提醒倍數並非神話般的固定 2 倍，但「參考點不對稱」依然強大。',
      en: 'Exact ratio varies by context, yet reference-point asymmetry remains robust.'
    },
    query: '"loss aversion" prospect theory Kahneman Tversky'
  },
  {
    id: 'hyperbolic-discounting',
    tag: 'decision',
    title: { zh: '雙曲折現', en: 'Hyperbolic Discounting' },
    origin: { zh: '時間偏好 · 1975 · George Ainslie', en: 'Psychology · 1975 · George Ainslie' },
    bullet: {
      zh: '我們非常大方地替「明年的自己」排滿自律計畫，卻在「今天就得開始」那一刻用極高折現率反悔。',
      en: 'We discount immediate comfort steeply yet stay idealistic about delays far away—causing systematic preference reversals.'
    },
    edge: {
      zh: '這不是意志力突然壞掉，是折扣曲線太陡導致距離逼近時偏好交叉反轉。',
      en: 'Steep near-term curvature flips tomorrow’s promise into today’s procrastination.'
    },
    query: '"hyperbolic discounting" time inconsistency Ainslie'
  },
  {
    id: 'exploration-exploitation',
    tag: 'decision',
    title: { zh: '探索與利用權衡', en: 'Explore–Exploit Tradeoff' },
    origin: { zh: '強化學習 · 1952 · Herbert Robbins', en: 'Decision · 1952 · Herbert Robbins' },
    bullet: {
      zh: '在時間有限的局裡，前期多踩幾家陌生餐廳以換取資訊，後期才穩穩去吃已知最強的那家——別在開局就死守舒適圈。',
      en: 'When the horizon is long, gather information by trying unknowns; as time runs short, cash in on the best option you already know.'
    },
    edge: {
      zh: '「資訊」只在你還有未來回合能兌現它時才有價值。',
      en: 'Information value shrinks to zero on the very last turn of the game.'
    },
    query: '"explore exploit tradeoff" multi-armed bandit Gittins'
  },
  {
    id: 'omission-bias',
    tag: 'decision',
    title: { zh: '不作為偏誤', en: 'Omission Bias' },
    origin: { zh: '責任心理 · 1990 · Ritov & Baron', en: 'Decision · 1990 · Ritov & Baron' },
    bullet: {
      zh: '面對同樣嚴重的後果，大腦總是覺得「出手害人」比「袖手旁觀出事」罪惡得多——因此系統性地高估維持現狀的安全。',
      en: 'People judge harmful actions far more harshly than equally harmful inactions, quietly subsidizing status-quo stagnation.'
    },
    edge: {
      zh: '「什麼都不做」其實也是一項選擇，只是它不容易被寫進事後追責報告裡。',
      en: 'Inaction carries real outcomes yet dodges the visible blame trail of acting.'
    },
    query: '"omission bias" Ritov Baron commission action'
  }
];

if (typeof module !== 'undefined') module.exports = { MENTAL_BULLETS };
