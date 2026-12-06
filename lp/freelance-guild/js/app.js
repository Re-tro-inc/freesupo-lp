const jobs = [
    {
      name: "ストラテジスト",
      en: "STRATEGIST",
      field: "SNS運用・マーケティング",
      desc: "企画や分析を武器に、企業や店舗のSNSを成長させる。",
      example: "投稿企画・SNS運用・データ分析",
      strength: "考える・分析する・伝える",
      first: "好きなSNSアカウントを3つ分析し、投稿案を作る。",
      color: "#84b8b0",
      icon: "chart",
      image: "images/job-strategist-59f6da4e1034.webp",
    },
    {
      name: "クリエイター",
      en: "CREATOR",
      field: "動画編集・コンテンツ制作",
      desc: "つくる力を磨き、動画やクリエイティブで価値を届ける。",
      example: "ショート動画制作・編集・構成",
      strength: "つくる・工夫する・集中する",
      first: "参考動画をもとに、30秒の編集見本を作る。",
      color: "#d7a76d",
      icon: "video",
      image: "images/job-creator-ca1e45085e1b.webp",
    },
    {
      name: "トレーダー",
      en: "TRADER",
      field: "物販・EC",
      desc: "商品を見つけ、売れる仕組みを考える。商いの力を磨く。",
      example: "商品リサーチ・仕入れ・販売",
      strength: "比較する・調べる・数字を見る",
      first: "身近な商品の相場と販売価格を調べ、利益を計算する。",
      color: "#cda275",
      icon: "bag",
      image: "images/job-trader-2285f49a9877.webp",
    },
    {
      name: "テクノロジスト",
      en: "TECHNOLOGIST",
      field: "生成AI・業務効率化",
      desc: "新しいツールを使いこなし、仕事の可能性を広げる。",
      example: "AI活用・文章制作・業務改善",
      strength: "試す・仕組み化する・改善する",
      first: "AIを使い、身近な作業を一つ効率化する。",
      color: "#9ca9d7",
      icon: "cpu",
      image: "images/job-technologist-e686b5454c02.webp",
    },
  ],
  quests = [
    [
      "01",
      "DISCOVER",
      "自分に合う仕事を見つける",
      "得意なこと、興味、使える時間を整理。挑戦する方向性を決める。",
      "ジョブ診断・目標設定",
      "まずは診断を受け、続けられそうな働き方を考えよう。",
    ],
    [
      "02",
      "TRAIN",
      "スキルを身につける",
      "見本を参考に手を動かし、先輩の助言を受けながら基礎を磨く。",
      "学習・制作練習",
      "目標の仕事で必要になる基本的な操作や考え方を一つずつ練習しよう。",
    ],
    [
      "03",
      "CHALLENGE",
      "実践に挑戦する",
      "制作・発信・販売など、小さな実践を重ねて改善する。",
      "制作・改善・実践",
      "自分のジョブに合った成果物を作り、改善点を見つけよう。",
    ],
    [
      "04",
      "LEVEL UP",
      "自分の力で稼ぐことを目指す",
      "身につけた力を活かし、仕事の選択肢を増やしていく。",
      "収益化・次の目標",
      "仕事への応募や販売など、現実の収益化に向けて次の行動を選ぼう。",
    ],
  ],
  arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>`;
const modal = document.querySelector("#modal"),
  body = document.querySelector("#modal-body");
let previousFocus = null,
  answers = [],
  question = 0;
const questions = [
  {
    q: "どんなことに夢中になりやすい？",
    options: [
      "人やサービスの魅力を考える",
      "動画や画像などをつくる",
      "商品を比較して良いものを見つける",
      "新しいツールを試して工夫する",
    ],
  },
  {
    q: "仕事をするとき、得意なのは？",
    options: [
      "企画や情報整理、分析",
      "細かい作業を集中して進める",
      "数字や相場を見て判断する",
      "作業の手順や仕組みを改善する",
    ],
  },
  {
    q: "これから身につけたい力は？",
    options: [
      "人に伝え、興味を持ってもらう力",
      "アイデアを形にする制作力",
      "売れる商品を見つける力",
      "AIやツールを使いこなす力",
    ],
  },
  {
    q: "最初にやってみたい挑戦は？",
    options: [
      "SNSの投稿を企画する",
      "短い動画を編集する",
      "商品の価格や需要を調べる",
      "AIで作業を効率化する",
    ],
  },
];
function openModal() {
  if (!modal.open) {
    previousFocus = document.activeElement;
    modal.showModal();
    document.body.style.overflow = "hidden";
  }
  document.querySelector("#close").focus();
}
function closeModal() {
  if (modal.open) modal.close();
}
modal.addEventListener("close", () => {
  document.body.style.overflow = "";
  previousFocus?.focus();
});
document.querySelector("#close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
function startQuiz() {
  answers = [];
  question = 0;
  renderQuestion();
  openModal();
}
function renderQuestion() {
  const item = questions[question];
  body.innerHTML = `<div class="dialog-eyebrow">ジョブ適性診断　${question + 1} / ${questions.length}</div><div class="quiz-progress"><div style="width:${((question + 1) / questions.length) * 100}%"></div></div><h2 id="modal-title">${item.q}</h2><p>最も自分に近いものを1つ選んでください。</p><div class="quiz-options">${item.options.map((x, i) => `<button class="quiz-choice" data-answer="${i}"><span class="choice-letter">${"ABCD"[i]}</span>${x}</button>`).join("")}</div>${question > 0 ? '<button class="back" id="prev-question">前の質問に戻る</button>' : ""}<p class="dialog-note">デモ診断です。回答は外部に送信されません。</p>`;
  body.querySelectorAll("[data-answer]").forEach(
    (b) =>
      (b.onclick = () => {
        answers[question] = Number(b.dataset.answer);
        question++;
        if (question < questions.length) {
          renderQuestion();
          body.querySelector(".quiz-choice").focus();
        } else {
          renderResult();
        }
      }),
  );
  body.querySelector("#prev-question")?.addEventListener("click", () => {
    question--;
    renderQuestion();
    body.querySelector(".quiz-choice").focus();
  });
}
function renderResult() {
  const counts = [0, 0, 0, 0];
  answers.forEach((a) => counts[a]++);
  const max = Math.max(...counts);
  const candidates = counts
    .map((c, i) => (c === max ? i : -1))
    .filter((i) => i >= 0);
  const winner = candidates.includes(answers[0]) ? answers[0] : candidates[0];
  const j = jobs[winner];
  body.innerHTML = `<div class="dialog-eyebrow">ジョブ適性診断結果</div><h2 id="modal-title">あなたのジョブ候補は<br><span style="color:${j.color}">${j.name}</span></h2><img class="dialog-img" src="${j.image}" alt="${j.name}"><p><strong>${j.field}</strong><br>${j.desc}</p><div class="result-data"><small>あなたの強みのヒント</small><strong>${j.strength}</strong></div><div class="result-data"><small>最初のクエスト</small><strong>${j.first}</strong></div><button class="primary" id="result-roadmap">無料ロードマップ作成会の内容を見る ${arrow}</button><button class="dialog-cta-secondary" id="restart">もう一度診断する</button><p class="dialog-note">本番想定：LINEで診断結果と8大特典を受け取り、無料ロードマップ作成会へ。本画面は簡易デモです。</p>`;
  body.querySelector("#result-roadmap").onclick = () => {
    const destination = window.guildLp.buildUtageUrl(j.en);
    if (destination) {
      window.guildLp.trackConversion();
      window.location.assign(destination);
      return;
    }
    closeModal();
    document.querySelector("#bonus").scrollIntoView({ behavior: "smooth" });
  };
  body.querySelector("#restart").onclick = startQuiz;
  body.querySelector("#result-roadmap").focus();
}
function showJob(i) {
  const j = jobs[i];
  body.innerHTML = `<div class="dialog-eyebrow">ジョブ紹介</div><h2 id="modal-title">${j.name}</h2><img class="dialog-img" src="${j.image}" alt="${j.name}"><p><strong>${j.field}</strong><br>${j.desc}</p><div class="result-data"><small>現実の仕事内容</small><strong>${j.example}</strong></div><div class="result-data"><small>最初のクエスト</small><strong>${j.first}</strong></div><button class="primary" id="job-quiz">無料でジョブ適性を診断する ${arrow}</button>`;
  body.querySelector("#job-quiz").onclick = startQuiz;
  openModal();
}
function showQuest(i) {
  const q = quests[i];
  body.innerHTML = `<div class="dialog-eyebrow">クエスト ${q[0]}</div><h2 id="modal-title">${q[2]}</h2><p>${q[3]}</p><div class="result-data"><small>このクエストで取り組むこと</small><strong>${q[5]}</strong></div><div class="result-data"><small>目指す成果</small><strong>${q[4]}</strong></div><button class="primary" id="quest-next">${i === 3 ? "無料ジョブ診断へ" : "次のクエストを見る"} ${arrow}</button><p class="dialog-note">学習ステップのイメージです。案件や報酬の提供を保証しません。</p>`;
  body.querySelector("#quest-next").onclick = () =>
    i === 3 ? startQuiz() : showQuest(i + 1);
  openModal();
}
document
  .querySelectorAll("[data-quiz]")
  .forEach((b) => b.addEventListener("click", startQuiz));
document
  .querySelectorAll("[data-job]")
  .forEach((b) =>
    b.addEventListener("click", () => showJob(Number(b.dataset.job))),
  );
document
  .querySelectorAll("[data-quest]")
  .forEach((b) =>
    b.addEventListener("click", () => showQuest(Number(b.dataset.quest))),
  );
const hero = document.querySelector(".hero"),
  sticky = document.querySelector("#mobileCta"),
  progress = document.querySelector("#topProgress");
function update() {
  const y = scrollY,
    den = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (den > 0 ? (y / den) * 100 : 0) + "%";
  sticky.classList.toggle(
    "visible",
    y > hero.offsetHeight - 120 &&
      y < document.documentElement.scrollHeight - innerHeight - 180,
  );
}
addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
update();

const memberTabs = [...document.querySelectorAll("[data-member]")],
  memberPanel = document.querySelector("#member-panel");
const panelViews = [
  `<div class="panel-top"><div><div class="panel-kicker">ギルド集会所</div><h3>今日の挑戦を、仲間と共有。</h3><p>同じ目標を持つ人と交流し、悩みや学びを共有する場。</p></div><span class="panel-tag">交流イメージ</span></div><div class="lounge-art" style="background-image:url(images/guild-hall-54a6d31e8c29.webp)"><b>一人で悩まない。仲間がいる。</b></div><div class="sample-row"><span class="row-chip">交流テーマ例</span><p>今日取り組んだこと・仕事の選び方・制作の相談</p><span class="arrow-end">↗</span></div>`,
  `<div class="panel-top"><div><div class="panel-kicker">クエスト掲示板</div><h3>次にやることが、わかる。</h3><p>小さな実践から始め、仕事につながる力を磨く。</p></div><span class="panel-tag">課題例</span></div><div class="sample-task"><span class="task-num">01</span><div><strong>自分に合うジョブを選ぶ</strong><small>得意・興味・使える時間を整理</small></div></div><div class="sample-task"><span class="task-num">02</span><div><strong>見本をつくる</strong><small>選んだ職種で、最初の成果物を制作</small></div></div><div class="sample-task"><span class="task-num">03</span><div><strong>フィードバックをもとに改善</strong><small>制作物を見直し、次の挑戦へ</small></div></div>`,
  `<div class="panel-top"><div><div class="panel-kicker">スキルツリー</div><h3>成長を、一歩ずつ実感。</h3><p>SNS運用を選んだ場合の学習ルート例。</p></div><span class="panel-tag">学習例</span></div><div class="tree-track"><div class="tree-step"><small>LV. 01</small><b>リサーチ</b><p>参考アカウントを分析する</p></div><div class="tree-step"><small>LV. 02</small><b>企画・制作</b><p>投稿案と見本をつくる</p></div><div class="tree-step"><small>LV. 03</small><b>運用・改善</b><p>結果を見て次の企画に活かす</p></div></div><div class="sample-row"><span class="row-chip">次の目標</span><p>仕事で使える成果物をまとめる</p><span class="arrow-end">→</span></div>`,
  `<div class="panel-top"><div><div class="panel-kicker">先輩に相談</div><h3>迷ったときは、先輩に。</h3><p>現役フリーランスと、仕事の選び方や実践について相談するイメージ。</p></div><span class="panel-tag">会話例</span></div><div class="mentor-box"><div class="mentor-line"><div class="avatar">YOU</div><div><b>初心者メンバー（例）</b><p>仕事終わりの時間で始めたいのですが、何から取り組むとよいですか？</p></div></div><div class="mentor-line"><div class="avatar">GM</div><div><b>ギルドマスター（例）</b><p>まずは使える時間と興味のある仕事を整理しましょう。小さな目標を決めて、制作見本から始めるのがおすすめです。</p></div></div></div><div class="sample-row"><span class="row-chip">相談テーマ例</span><p>仕事選び・学習計画・制作の改善点</p></div>`,
];
function showMember(index) {
  memberTabs.forEach((b, i) => {
    b.setAttribute("aria-selected", String(i === index));
    b.tabIndex = i === index ? 0 : -1;
  });
  memberPanel.setAttribute("aria-labelledby", memberTabs[index].id);
  memberPanel.innerHTML = panelViews[index];
}
memberTabs.forEach((b, i) => {
  b.addEventListener("click", () => showMember(i));
  b.addEventListener("keydown", (e) => {
    let n = i;
    if (["ArrowDown", "ArrowRight"].includes(e.key)) n = (i + 1) % 4;
    else if (["ArrowUp", "ArrowLeft"].includes(e.key)) n = (i + 3) % 4;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = 3;
    else return;
    e.preventDefault();
    showMember(n);
    memberTabs[n].focus();
  });
});
showMember(0);
