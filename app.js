/* AI4S Benchmark Human Expert Workbench — Quiet Archival & Engineering UI */
(function () {
  const DATA = window.BENCHMARK_DATA;

  const SVG_LOCK = `<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>`;
  const SVG_CLOCK = `<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2.2 1.4"/></svg>`;
  const SVG_CHECK = `<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 8.4l3.1 3.1 6.5-7"/></svg>`;
  const SVG_SCALE = `<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v11M5 13.5h6M3.2 5.2h9.6M3.2 5.2L1.8 8.8a1.7 1.7 0 0 0 3.1 0L3.5 5.2M12.8 5.2l-1.4 3.6a1.7 1.7 0 0 0 3.1 0l-1.4-3.6"/></svg>`;
  const SVG_CROSS = `<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>`;
  const SVG_BLOCK = `<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M3.9 12.1L12.1 3.9"/></svg>`;

  const I18N = {
    zh: {
      brandSub: "活体科学对象人类专家评估工作台",
      navWorkbench: "工作台",
      navAudit: "一致率与审计",
      railHeading: "科学对象",
      timelineLabel: "历史评估截止日",
      blindActive: "盲评隔离：已屏蔽截止日后版本、引用量与 AI 评分",
      blindBrowse: "档案视图：可查看全部历史切片",
      lockedFuture: "盲评锁定",
      modeTriage: "证据筛选与核验",
      modeOvl: "OVL 独立盲评",
      modeScore: "SCORE 贡献盲评",
      modeConflict: "分歧锁卡与修订",
      modeRecord: "演化档案与申诉",
      triageShortcuts: "快捷键：",
      triageInclude: "纳入可用",
      triageOmega: "归入复现或反证 (ω)",
      triageExclude: "排除",
      triageBlock: "阻断 / 不可读",
      exclusionPrompt: "选择排除原因（计入审计记录）：",
      exclusionReasons: [
        "仅在 Introduction / Related Work 背景提及",
        "仅在常规多榜单跑分表中顺手汇报成绩",
        "名称巧合，非同一科学对象本体",
        "发表时间晚于当前评估截止日"
      ],
      readerTitle: "盲化原文证据包（仅限截止日前文献）",
      outlinerTitle: "证据大纲",
      pinEvidence: "+ 存为证据",
      noChips: "在左栏点击任意段落的「+ 存为证据」，自动生成带页码定位的 E# 编号。",
      ovlFormTitle: "OVL 结构化评估",
      scoreFormTitle: "SCORE 结构化评估",
      submitAndExport: "校验并导出 JSON",
      conflictEmpty: "当前对象的该时间切片没有待处理的分歧锁卡或修订审批。",
      resolveLock: "锁定决策并导出记录",
      approveChildRun: "核准并更新资料包 → 派生 Child Run",
      newChallengeTitle: "提交外部申诉 (Challenge / Appeal)",
      submitChallenge: "提交申诉",
      addEvidenceBtn: "+ 补充证据",
      supplementTitle: "补充缺失历史证据（更新资料包）",
      supplementSub: "当自动检索遗漏关键文献、版本手册、执行日志或官方勘误时，在此补录并生成新版资料包，触发系统基于新包重新盲评（不直接手改分数）。",
      supplementSubmit: "写入新版资料包并标记重评",
      supplementCancel: "返回筛选",
      auditTitle: "人机一致率、覆盖度与人工成本审计",
      auditSub: "汇总 11 个冻结科学对象 (136 切面) 的基准信度指标，以及当前会话的实时人工操作统计。"
    },
    en: {
      brandSub: "Living Scientific Object Expert Workbench",
      navWorkbench: "Workbench",
      navAudit: "Agreement & Audit",
      railHeading: "Scientific Objects",
      timelineLabel: "Evaluation Cutoff",
      blindActive: "Blind mode: future releases, citations, and AI votes hidden",
      blindBrowse: "Record view: full longitudinal timeline unlocked",
      lockedFuture: "Locked",
      modeTriage: "Evidence Triage",
      modeOvl: "OVL Blind Evaluation",
      modeScore: "SCORE Blind Evaluation",
      modeConflict: "Conflicts & Revisions",
      modeRecord: "Record & Challenges",
      triageShortcuts: "Shortcuts:",
      triageInclude: "Include",
      triageOmega: "Corroboration / Dispute (ω)",
      triageExclude: "Exclude",
      triageBlock: "Blocked",
      exclusionPrompt: "Select mandatory exclusion reason (logged for audit):",
      exclusionReasons: [
        "Background mention only (Introduction / Related Work)",
        "Routine multi-benchmark leaderboard table only",
        "Name collision, different scientific object",
        "Published after target evaluation cutoff date"
      ],
      readerTitle: "Blinded Source Packet (up to cutoff date)",
      outlinerTitle: "Evidence Outliner",
      pinEvidence: "+ Pin evidence",
      noChips: "Click '+ Pin evidence' on any passage to create a grounded E# reference.",
      ovlFormTitle: "OVL Assessment",
      scoreFormTitle: "SCORE Assessment",
      submitAndExport: "Validate & Export JSON",
      conflictEmpty: "No open scope locks, reviewer disagreements, or cross-year revisions for this object.",
      resolveLock: "Lock Decision & Export",
      approveChildRun: "Approve & Update Packet → Spawn Child Run",
      newChallengeTitle: "Submit External Challenge / Appeal",
      submitChallenge: "Submit Challenge",
      addEvidenceBtn: "+ Supplement",
      supplementTitle: "Supplement Missing Historical Evidence (Update Packet)",
      supplementSub: "Add missing pre-cutoff papers, manuals, execution logs, or errata to build a new immutable packet for LLM re-evaluation without manually overriding scores.",
      supplementSubmit: "Build Updated Packet & Queue Re-eval",
      supplementCancel: "Back to Triage",
      auditTitle: "Inter-Rater Reliability, Coverage & Effort Audit",
      auditSub: "Cohort reliability across 11 frozen scientific objects (136 cutoffs) alongside live session activity."
    }
  };

  const F_FUNCTIONS = [
    { id: "F1", zh: "研究问题与目标设定", en: "Problem framing & goal selection" },
    { id: "F2", zh: "假设与候选方案生成", en: "Hypothesis & candidate generation" },
    { id: "F3", zh: "实验/证明协议设计", en: "Protocol / proof plan design" },
    { id: "F4", zh: "实验或计算执行", en: "Execution (lab or compute)" },
    { id: "F5", zh: "数据观测与结果解析", en: "Observation & data analysis" },
    { id: "F6", zh: "失败诊断与路径修正", en: "Failure diagnosis & replanning" },
    { id: "F7", zh: "备择解释与对照设计", en: "Controls & alternative testing" },
    { id: "F8", zh: "终止条件与质量放行", en: "Stopping rule & quality gate" },
    { id: "F9", zh: "外部工具/资源调配", en: "External resource orchestration" },
    { id: "F10", zh: "核心科学主张定稿", en: "Final scientific claim sign-off" }
  ];

  const state = {
    lang: "zh",
    view: "workbench",
    objectId: DATA.objects[0].id,
    cutoffDate: DATA.objects[0].defaultCutoff,
    mode: "triage",
    selectedTriageId: DATA.objects[0].triageItems[0].id,
    activeDocIndex: 0,
    scoreSubTab: "direct",
    conflictIndex: 0,
    chipsByObject: {},
    ovlForms: {},
    scoreForms: {},
    pendingExclusionFor: null,
    addingSupplement: false,
    packetVersions: {},
    sessionStats: {
      startedAt: Date.now(),
      triaged: 0,
      evaluationsSubmitted: 0,
      conflictsResolved: 0,
      packetsUpdated: 0,
      childRunsSpawned: 0
    }
  };

  function t(key) {
    return I18N[state.lang][key] || key;
  }

  function currentObject() {
    return DATA.objects.find((o) => o.id === state.objectId) || DATA.objects[0];
  }

  function currentCutoffObj(obj) {
    return obj.cutoffs.find((c) => c.date === state.cutoffDate) || obj.cutoffs[0];
  }

  function isBlindMode() {
    return state.mode === "ovl" || state.mode === "score";
  }

  function getChips(objId) {
    if (!state.chipsByObject[objId]) {
      const obj = DATA.objects.find((o) => o.id === objId);
      const firstDoc = obj && obj.documents[0];
      const firstP = firstDoc && firstDoc.passages[0];
      state.chipsByObject[objId] = firstP
        ? [{ id: "E1", passageId: firstP.id, page: firstP.page, section: firstP.section, quote: firstP.text }]
        : [];
    }
    return state.chipsByObject[objId];
  }

  function getOvlForm(key, obj) {
    if (!state.ovlForms[key]) {
      const fMatrix = {};
      F_FUNCTIONS.forEach((f) => {
        fMatrix[f.id] = obj.id === "OBJ-ALAB" && ["F2", "F4", "F6"].includes(f.id) ? "AI" : "Human";
      });
      state.ovlForms[key] = {
        coreClaim: obj.lockedIdentity,
        oLevel: obj.id === "OBJ-ALAB" || obj.id === "OBJ-HALICIN" ? "O4" : "O3",
        oChecks: {
          realWorldTest: obj.id === "OBJ-ALAB" || obj.id === "OBJ-HALICIN",
          unknownMechanism: false
        },
        vLevel: obj.id === "OBJ-HALICIN" ? "V3" : "V2",
        vChecks: { m1: true, m2: true, m3: false, e3Survives: false },
        lLevel: obj.id === "OBJ-ALAB" ? "L2" : obj.id === "OBJ-SINDY" ? "L1" : "L0",
        aiChangedPath: obj.id === "OBJ-ALAB",
        fMatrix,
        integrityBlocker: obj.id === "OBJ-ALAB" ? "contested" : "none",
        boundEvidence: ["E1"]
      };
    }
    return state.ovlForms[key];
  }

  function getScoreForm(key) {
    if (!state.scoreForms[key]) {
      state.scoreForms[key] = {
        d1a: 4, d1b: 4, d2a: 4, d2b: 4, d3a: 4, d3b: 3,
        w: "W3",
        branchCito: "cito:usesMethodIn",
        g1: 4, g2: 3, g3: 3,
        isTwoHop: false,
        subDiscipline: DATA.subDisciplines[9],
        boundEvidence: ["E1"]
      };
    }
    return state.scoreForms[key];
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function downloadJson(filename, payload) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightExcerpt(text, tokens) {
    let html = escapeHtml(text);
    (tokens || []).forEach((tok) => {
      const safe = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      html = html.replace(new RegExp(`(${safe})`, "gi"), '<mark class="hl-token">$1</mark>');
    });
    return html;
  }

  function render() {
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("navWorkbench").textContent = t("navWorkbench");
    document.getElementById("navAudit").textContent = t("navAudit");
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    const root = document.getElementById("appRoot");
    if (state.view === "audit") {
      root.innerHTML = renderAuditView();
      bindEvents();
      return;
    }

    const obj = currentObject();
    const cutoff = currentCutoffObj(obj);
    const blind = isBlindMode();

    root.innerHTML = `
      <div class="app-layout">
        ${renderObjectRail(obj, cutoff, blind)}
        <main class="main-canvas">
          ${renderObjectMasthead(obj, cutoff, blind)}
          ${renderActiveMode(obj, cutoff)}
        </main>
      </div>
    `;
    bindEvents();
  }

  function renderObjectRail(activeObj, cutoff, blind) {
    return `
      <aside class="object-rail" aria-label="Scientific Objects and Timeline">
        <div class="rail-section">
          <div class="rail-heading">${t("railHeading")}</div>
          ${DATA.objects.map((o) => {
            const latest = o.cutoffs[o.cutoffs.length - 1];
            const domain = state.lang === "zh" ? o.domainZh : o.domainEn;
            const active = o.id === activeObj.id;
            return `
              <button type="button" class="object-item ${active ? "active" : ""}" data-select-object="${o.id}">
                <div class="object-item-head">
                  <span class="object-item-name">${escapeHtml(o.name)}</span>
                  <span class="object-item-score">${blind && active ? "Blind" : latest.score.toFixed(1)}</span>
                </div>
                <div class="object-item-meta">${escapeHtml(domain)}</div>
              </button>
            `;
          }).join("")}
        </div>

        <div class="rail-section">
          <div class="rail-heading">${t("timelineLabel")}</div>
          <div class="v-timeline">
            ${activeObj.cutoffs.map((c) => {
              const isFutureLocked = blind && c.date > cutoff.date;
              const isActive = c.date === cutoff.date;
              return `
                <button
                  type="button"
                  class="v-step ${isActive ? "active" : ""} ${isFutureLocked ? "locked" : ""}"
                  data-select-cutoff="${c.date}"
                  ${isFutureLocked ? "disabled" : ""}
                >
                  <span class="v-step-dot" aria-hidden="true"></span>
                  <span class="v-step-date">${escapeHtml(c.date)}</span>
                  <span class="v-step-milestone">${isFutureLocked ? t("lockedFuture") : escapeHtml(c.milestone)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </aside>
    `;
  }

  function renderObjectMasthead(obj, cutoff, blind) {
    const sub = state.lang === "zh" ? obj.subtitleZh : obj.subtitleEn;
    const openTriage = obj.triageItems.filter((i) => i.status === "pending").length;
    const openConflicts = obj.conflicts.filter((c) => c.status === "open").length;
    const openChallenges = obj.challenges.length;

    return `
      <header class="object-masthead">
        <div class="masthead-row">
          <div>
            <div class="object-title-group">
              <h1 class="object-title">${escapeHtml(obj.name)}</h1>
              <span class="cutoff-inline">${state.lang === "zh" ? "截至 " : "Cutoff: "}${escapeHtml(cutoff.date)} · ${escapeHtml(cutoff.milestone)}</span>
            </div>
            <p class="object-subtitle">${escapeHtml(sub)}</p>
          </div>
          <div class="blind-note ${blind ? "is-blind" : ""}">
            ${blind ? SVG_LOCK : SVG_CLOCK}
            <span>${blind ? t("blindActive") : t("blindBrowse")}</span>
          </div>
        </div>

        <div class="mode-tabs" role="tablist" aria-label="Task Modes" style="border-top:none;">
          <button type="button" class="mode-tab ${state.mode === "triage" ? "active" : ""}" data-mode="triage">
            ${t("modeTriage")} <span class="mode-count">${openTriage}/${obj.triageItems.length}</span>
          </button>
          <button type="button" class="mode-tab ${state.mode === "ovl" ? "active" : ""}" data-mode="ovl">
            ${t("modeOvl")}
          </button>
          <button type="button" class="mode-tab ${state.mode === "score" ? "active" : ""}" data-mode="score">
            ${t("modeScore")}
          </button>
          <button type="button" class="mode-tab ${state.mode === "conflict" ? "active" : ""}" data-mode="conflict">
            ${t("modeConflict")} <span class="mode-count">${openConflicts}</span>
          </button>
          <button type="button" class="mode-tab ${state.mode === "record" ? "active" : ""}" data-mode="record">
            ${t("modeRecord")} <span class="mode-count">${openChallenges}</span>
          </button>
        </div>
      </header>
    `;
  }

  function renderActiveMode(obj, cutoff) {
    if (state.mode === "triage") return renderTriageMode(obj, cutoff);
    if (state.mode === "ovl") return renderOvlMode(obj, cutoff);
    if (state.mode === "score") return renderScoreMode(obj, cutoff);
    if (state.mode === "conflict") return renderConflictMode(obj, cutoff);
    return renderRecordMode(obj, cutoff);
  }

  function getPacketVersion(objId, cutoffDate) {
    const key = `${objId}__${cutoffDate}`;
    return state.packetVersions[key] || 1;
  }

  function bumpPacketVersion(objId, cutoffDate) {
    const key = `${objId}__${cutoffDate}`;
    state.packetVersions[key] = (state.packetVersions[key] || 1) + 1;
    state.sessionStats.packetsUpdated += 1;
    return state.packetVersions[key];
  }

  /* ================= MODE A: EVIDENCE TRIAGE ================= */
  function renderTriageMode(obj, cutoff) {
    const items = obj.triageItems;
    const selected = items.find((i) => i.id === state.selectedTriageId) || items[0];
    if (!selected && !state.addingSupplement) return `<div class="content-pad"><p class="form-help">No items queued.</p></div>`;

    const pktVer = getPacketVersion(obj.id, cutoff.date);
    const pktLabel = `PKT-${cutoff.date.slice(0, 4)}-v${pktVer}`;

    const statusLabel = (item) => {
      if (item.status === "included") return `<span class="tone-ok"><span class="dot dot-ok"></span>usable</span>`;
      if (item.status === "omega") return `<span class="tone-warn"><span class="dot dot-warn"></span>ω channel</span>`;
      if (item.status === "excluded") return `<span class="tone-danger"><span class="dot dot-danger"></span>excluded</span>`;
      if (item.status === "blocked") return `<span class="tone-danger"><span class="dot dot-danger"></span>blocked</span>`;
      return `<span><span class="dot dot-muted"></span>pending</span>`;
    };

    const showExclusionPicker = selected && state.pendingExclusionFor === selected.id;

    const counts = {
      total: items.length,
      included: items.filter((i) => i.status === "included").length,
      omega: items.filter((i) => i.status === "omega").length,
      excluded: items.filter((i) => i.status === "excluded").length,
      blocked: items.filter((i) => i.status === "blocked").length,
      pending: items.filter((i) => i.status === "pending").length
    };
    const isSubstantiveSection = selected && ["Methods", "Results", "Materials", "Proofs", "Implementation", "Correction Notice", "Manual / Log"].includes(selected.section);

    return `
      <div class="triage-grid">
        <div class="triage-list">
          <div class="triage-list-head">
            <span class="packet-id">${escapeHtml(pktLabel)}</span>
            <button type="button" class="link-action" data-toggle-supplement>${state.addingSupplement ? t("supplementCancel") : t("addEvidenceBtn")}</button>
          </div>
          ${items.map((item) => `
            <button type="button" class="triage-row ${!state.addingSupplement && selected && item.id === selected.id ? "active" : ""}" data-triage-select="${item.id}">
              <div class="triage-row-title">${escapeHtml(item.title)}</div>
              <div class="triage-row-meta">
                <span>${escapeHtml(item.year)} · ${escapeHtml(item.section)}${item.humanSupplemented ? " · 人工补录" : ""}</span>
                ${statusLabel(item)}
              </div>
            </button>
          `).join("")}
        </div>

        ${state.addingSupplement ? `
          <div class="triage-detail">
            <div>
              <h2 class="article-title" style="margin-bottom:6px;">${t("supplementTitle")}</h2>
              <p class="form-help" style="margin:0;">${t("supplementSub")}</p>
            </div>

            <div class="supplement-grid">
              <div>
                <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? "证据归属通道" : "Evidence Channel"}</label>
                <select class="input-select" id="suppKind">
                  <option value="included">${state.lang === "zh" ? "下游实质使用 / 核心材料 (U_gen / OVL)" : "Substantive Downstream / Core Evidence (U_gen / OVL)"}</option>
                  <option value="omega">${state.lang === "zh" ? "独立复现、反证或官方勘误 (ω 通道)" : "Independent Replication, Dispute, or Erratum (ω)"}</option>
                </select>
              </div>
              <div>
                <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? `发表/公开日期（必须 <= ${cutoff.date}）` : `Publication Date (must be <= ${cutoff.date})`}</label>
                <input type="date" class="input-select" id="suppDate" value="${escapeHtml(cutoff.date)}" max="${escapeHtml(cutoff.date)}" />
              </div>
              <div>
                <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? "文献 / 手册 / 日志标题" : "Paper / Manual / Log Title"}</label>
                <input type="text" class="input-select" id="suppTitle" placeholder="${state.lang === "zh" ? "例如：Independent wet-lab replication of..." : "e.g., Independent wet-lab replication of..."}" />
              </div>
              <div>
                <label class="field-label" style="margin-top:0;">DOI / URL</label>
                <input type="text" class="input-select" id="suppDoi" placeholder="10.1038/..." />
              </div>
              <div>
                <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? "出处期刊 / 平台" : "Venue / Source"}</label>
                <input type="text" class="input-select" id="suppSource" placeholder="Nature / bioRxiv / GitHub Release" />
              </div>
              <div>
                <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? "正文位置与页码" : "Section & Page"}</label>
                <input type="text" class="input-select" id="suppSection" value="Methods" placeholder="Methods / Results / Manual / Log" />
              </div>
            </div>

            <div>
              <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? "关键原文摘录（必填，作为新资料包锚点）" : "Verbatim Excerpt (Required evidence anchor)"}</label>
              <textarea class="input-textarea" id="suppExcerpt" placeholder="${state.lang === "zh" ? "粘贴原文中证明实质使用、独立复现或官方勘误的关键段落..." : "Paste the verbatim passage proving substantive use, replication, or erratum..."}"></textarea>
            </div>

            <div class="action-bar" style="justify-content:flex-start;">
              <button type="button" class="btn btn-primary" data-submit-supplement>${t("supplementSubmit")}</button>
              <button type="button" class="btn" data-toggle-supplement>${t("supplementCancel")}</button>
            </div>
          </div>
        ` : `
          <div class="triage-detail">
            <div>
              <h2 class="article-title">${escapeHtml(selected.title)}</h2>
              <div class="meta-strip">
                <span><strong>${escapeHtml(selected.source)}</strong></span>
                <span class="tabular">DOI: ${escapeHtml(selected.doi)}</span>
                <span class="tabular">${escapeHtml(selected.year)}</span>
                <span class="tabular">${escapeHtml(selected.page)} · ${escapeHtml(selected.section)}</span>
              </div>
            </div>

            <div class="passage-quote">${highlightExcerpt(selected.excerpt, selected.matchedTokens)}</div>

            <div class="triage-checks">
              <div class="triage-check-item">
                <span class="triage-check-label">${state.lang === "zh" ? "正文位置硬规则" : "Section Eligibility Rule"}</span>
                <span class="triage-check-val ${isSubstantiveSection ? "tone-ok" : "tone-warn"}">
                  ${isSubstantiveSection
                    ? (state.lang === "zh" ? `${selected.section} 段 · 满足实质使用位置要求` : `${selected.section} · Eligible substantive section`)
                    : (state.lang === "zh" ? `${selected.section} 段 · 疑似仅背景提及，建议核查排除` : `${selected.section} · Background section; verify exclusion`)}
                </span>
              </div>
              <div class="triage-check-item">
                <span class="triage-check-label">${state.lang === "zh" ? "历史时间边界核验" : "Temporal Cutoff Check"}</span>
                <span class="triage-check-val tabular">${escapeHtml(selected.year)} <= ${escapeHtml(cutoff.date)} (${state.lang === "zh" ? "时间合法" : "Valid"})</span>
              </div>
              <div class="triage-check-item">
                <span class="triage-check-label">${state.lang === "zh" ? "锁定对象标识符命中" : "Locked Identifier Match"}</span>
                <span class="triage-check-val">${escapeHtml((selected.matchedTokens || []).join(", "))}</span>
              </div>
              <div class="triage-check-item">
                <span class="triage-check-label">${state.lang === "zh" ? "对象本体归属" : "Target Object Identity"}</span>
                <span class="triage-check-val">${escapeHtml(obj.name)} · ${escapeHtml(obj.subtype)}</span>
              </div>
            </div>

            ${selected.exclusionReason ? `<p class="form-help" style="margin:0;">${state.lang === "zh" ? "已记录排除原因：" : "Recorded exclusion reason: "}${escapeHtml(selected.exclusionReason)}</p>` : ""}

            ${showExclusionPicker ? `
              <div class="editorial-note" style="margin-top:0;">
                <div style="font-weight:600; color:var(--ink-primary); margin-bottom:8px;">${t("exclusionPrompt")}</div>
                <div style="display:flex; flex-direction:column; gap:6px;">
                  ${t("exclusionReasons").map((reason) => `
                    <button type="button" class="btn" style="justify-content:flex-start;" data-confirm-exclude="${escapeHtml(reason)}">${escapeHtml(reason)}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <div>
              <label class="field-label" style="margin-top:0;">${state.lang === "zh" ? "审核备注（可选，随核验记录留档）" : "Reviewer Note (optional, logged with decision)"}</label>
              <textarea class="input-textarea" style="min-height:56px;" data-triage-note="${selected.id}" placeholder="${state.lang === "zh" ? "补充记录版本边界、实验对照或排除依据..." : "Add brief note on version scope, controls, or exclusion basis..."}">${escapeHtml(selected.note || "")}</textarea>
            </div>

            <div class="action-bar">
              <div class="decision-dock" role="group" aria-label="Primary Triage Decision">
                <button type="button" class="decision-btn is-include ${selected.status === "included" ? "active" : ""}" data-triage-action="included">
                  ${SVG_CHECK}<span>${t("triageInclude")}</span><span class="key-hint">I</span>
                </button>
                <button type="button" class="decision-btn is-omega ${selected.status === "omega" ? "active" : ""}" data-triage-action="omega">
                  ${SVG_SCALE}<span>${t("triageOmega")}</span><span class="key-hint">W</span>
                </button>
                <button type="button" class="decision-btn is-exclude ${selected.status === "excluded" ? "active" : ""}" data-triage-action="exclude_prompt">
                  ${SVG_CROSS}<span>${t("triageExclude")}</span><span class="key-hint">E</span>
                </button>
              </div>
              <button type="button" class="decision-ghost ${selected.status === "blocked" ? "active" : ""}" data-triage-action="blocked">
                ${SVG_BLOCK}<span>${t("triageBlock")}</span><span class="key-hint">M</span>
              </button>
            </div>

            <div class="triage-summary-bar">
              <span>${state.lang === "zh" ? "当前资料包" : "Packet"}: <strong>${escapeHtml(pktLabel)}</strong></span>
              <span>${state.lang === "zh" ? "队列进度" : "Queue"}: <strong>${counts.total - counts.pending}/${counts.total}</strong></span>
              <span>${state.lang === "zh" ? "纳入可用" : "Usable"}: <strong>${counts.included}</strong></span>
              <span>${state.lang === "zh" ? "复现/反证" : "ω"}: <strong>${counts.omega}</strong></span>
              <span>${state.lang === "zh" ? "已排除" : "Excluded"}: <strong>${counts.excluded}</strong></span>
            </div>
          </div>
        `}
      </div>
    `;
  }

  /* ================= SHARED READER WITH COMPACT INLINE EVIDENCE TRAY ================= */
  function renderReaderPane(obj, cutoff) {
    const doc = obj.documents[state.activeDocIndex] || obj.documents[0];
    const chips = getChips(obj.id);

    return `
      <div class="pane pane-reader">
        <div class="pane-head">
          <h2 class="pane-title">${t("readerTitle")}</h2>
          <span class="tabular" style="font-size:var(--text-sm); color:var(--ink-muted);">${escapeHtml(cutoff.date)}</span>
        </div>
        <div class="doc-tabs">
          ${obj.documents.map((d, i) => `
            <button type="button" class="doc-tab ${i === state.activeDocIndex ? "active" : ""}" data-doc-tab="${i}">${escapeHtml(d.tabLabel)}</button>
          `).join("")}
        </div>
        <div class="pane-body" style="flex:1;">
          <p class="form-help">${escapeHtml(doc.citation)}</p>
          ${doc.passages.map((p) => `
            <article class="reader-passage" id="passage-${p.id}">
              <div class="reader-passage-meta">
                <span>${escapeHtml(p.page)} · ${escapeHtml(p.section)}</span>
                <button type="button" class="link-action" data-pin-passage="${p.id}">${t("pinEvidence")}</button>
              </div>
              <p class="reader-passage-text">${escapeHtml(p.text)}</p>
            </article>
          `).join("")}
        </div>
        <div class="evidence-tray">
          <span class="evidence-tray-label">${t("outlinerTitle")} (${chips.length}):</span>
          ${chips.length === 0
            ? `<span style="color:var(--ink-muted);">${state.lang === "zh" ? "点击段落「+ 存为证据」添加引用" : "Click '+ Pin evidence' above"}</span>`
            : chips.map((c) => `
              <button type="button" class="evidence-tag" data-jump-passage="${c.passageId}" title="${escapeHtml(c.quote)}">
                <strong>${escapeHtml(c.id)}</strong> · ${escapeHtml(c.page)}
              </button>
            `).join("")}
        </div>
      </div>
    `;
  }

  /* ================= MODE B1: OVL BLIND EVALUATION ================= */
  function validateOvl(form, chips) {
    const errors = [];
    if (chips.length === 0 || form.boundEvidence.length === 0) {
      errors.push(state.lang === "zh" ? "请至少绑定 1 条证据芯片 (E#)" : "Bind at least one Evidence Chip (E#)");
    }
    if (form.oLevel === "O4" && !form.oChecks.realWorldTest) {
      errors.push(state.lang === "zh" ? "O4 必须勾选「需要真实物理/生物功能验证」" : "O4 requires checking real-world functional testing");
    }
    if (form.oLevel === "O6" && !form.oChecks.unknownMechanism) {
      errors.push(state.lang === "zh" ? "O6 必须勾选「涉及未知机理与实质推断」" : "O6 requires checking empirical unknown mechanism");
    }
    if (form.lLevel === "L2" && !form.aiChangedPath) {
      errors.push(state.lang === "zh" ? "L2 需确认 AI 基于新证据自主改路并执行" : "L2 requires confirming AI revised and executed a path");
    }
    return errors;
  }

  function renderOvlMode(obj, cutoff) {
    const formKey = `${obj.id}__${cutoff.date}`;
    const form = getOvlForm(formKey, obj);
    const chips = getChips(obj.id);
    const errors = validateOvl(form, chips);

    return `
      <div class="eval-2pane">
        ${renderReaderPane(obj, cutoff)}

        <div class="pane">
          <div class="pane-head">
            <h2 class="pane-title">${t("ovlFormTitle")}</h2>
            <span class="tabular" style="font-size:var(--text-sm); color:var(--ink-muted);">O · V · L</span>
          </div>
          <div class="pane-body">
            <div class="form-section">
              <div class="form-heading">Unit Card (Q1-Q2)</div>
              <textarea class="input-textarea" data-ovl-field="coreClaim">${escapeHtml(form.coreClaim)}</textarea>
            </div>

            <div class="form-section">
              <div class="form-heading">O · Problem Openness (Q3)</div>
              <div class="seg-strip">
                ${["O1", "O2", "O3", "O4", "O5", "O6"].map((lv) => `
                  <button type="button" class="${form.oLevel === lv ? "active" : ""}" data-ovl-set="oLevel" data-val="${lv}">${lv}</button>
                `).join("")}
              </div>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-check="realWorldTest" ${form.oChecks.realWorldTest ? "checked" : ""} />
                <span>${state.lang === "zh" ? "O4 要件：产出可实现实体且需要真实物理/生物功能验证" : "O4 gate: Realizable artifact requiring functional real-world testing"}</span>
              </label>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-check="unknownMechanism" ${form.oChecks.unknownMechanism ? "checked" : ""} />
                <span>${state.lang === "zh" ? "O6 要件：面向未知自然规律并需实质科学机理推断" : "O6 gate: Empirical unknown requiring substantive scientific inference"}</span>
              </label>
            </div>

            <div class="form-section">
              <div class="form-heading">V · Verification Strength (Q4-Q7)</div>
              <div class="seg-strip">
                ${["V0", "V1", "V2", "V3", "V4"].map((lv) => `
                  <button type="button" class="${form.vLevel === lv ? "active" : ""}" data-ovl-set="vLevel" data-val="${lv}">${lv}</button>
                `).join("")}
              </div>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-vcheck="m1" ${form.vChecks.m1 ? "checked" : ""} />
                <span>M1 Claim-specific direct testing evidenced</span>
              </label>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-vcheck="m2" ${form.vChecks.m2 ? "checked" : ""} />
                <span>M2 Controls & alternative explanations discriminate claim</span>
              </label>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-vcheck="m3" ${form.vChecks.m3 ? "checked" : ""} />
                <span>M3 Independent external replication / blind assessment</span>
              </label>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-vcheck="e3Survives" ${form.vChecks.e3Survives ? "checked" : ""} />
                <span>V4 Gate: E3 survives E4 removal + sustained infrastructure deployment</span>
              </label>
            </div>

            <div class="form-section">
              <div class="form-heading">L · Autonomy & F1-F10 Decision Rights (Q8-Q9)</div>
              <div class="seg-strip" style="margin-bottom:8px;">
                ${["L0", "L1", "L2", "L3", "N/A"].map((lv) => `
                  <button type="button" class="${form.lLevel === lv ? "active" : ""}" data-ovl-set="lLevel" data-val="${lv}">${lv}</button>
                `).join("")}
              </div>
              <label class="checklist-row">
                <input type="checkbox" data-ovl-bool="aiChangedPath" ${form.aiChangedPath ? "checked" : ""} />
                <span>${state.lang === "zh" ? "AI 基于新证据自主改变并执行了后续路径（无人工替代）" : "AI changed and executed a consequential path from new evidence"}</span>
              </label>
              <table class="f-matrix" style="margin-top:8px;">
                <thead><tr><th>Fn</th><th>${state.lang === "zh" ? "科研职能" : "Function"}</th><th>${state.lang === "zh" ? "归属" : "Authority"}</th></tr></thead>
                <tbody>
                  ${F_FUNCTIONS.map((f) => `
                    <tr>
                      <td class="tabular"><strong>${f.id}</strong></td>
                      <td>${state.lang === "zh" ? f.zh : f.en}</td>
                      <td>
                        <select class="input-select" style="padding:3px 6px;" data-f-select="${f.id}">
                          ${["Human", "AI", "Shared", "N/A"].map((opt) => `<option value="${opt}" ${form.fMatrix[f.id] === opt ? "selected" : ""}>${opt}</option>`).join("")}
                        </select>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>

            <div class="form-section">
              <div class="form-heading">${state.lang === "zh" ? "绑定证据与完整性检查 (Q10)" : "Bound Evidence & Integrity (Q10)"}</div>
              <div class="seg-strip" style="margin-bottom:10px;">
                ${chips.map((c) => `
                  <button type="button" class="${form.boundEvidence.includes(c.id) ? "active" : ""}" data-toggle-ovl-chip="${c.id}">${escapeHtml(c.id)} · ${escapeHtml(c.page)}</button>
                `).join("")}
              </div>
              <select class="input-select" data-ovl-select="integrityBlocker">
                <option value="none" ${form.integrityBlocker === "none" ? "selected" : ""}>None (No retraction / contestation blocker)</option>
                <option value="contested" ${form.integrityBlocker === "contested" ? "selected" : ""}>Contested (Unresolved scope/characterization dispute)</option>
                <option value="NR" ${form.integrityBlocker === "NR" ? "selected" : ""}>NR / NE / IE (Insufficient evidence in packet)</option>
              </select>
            </div>
          </div>

          <div class="validation-bar">
            <div class="${errors.length ? "tone-danger" : "tone-ok"}">
              ${errors.length ? escapeHtml(errors[0]) : (state.lang === "zh" ? "规则自检通过" : "Consistency checks passed")}
            </div>
            <button type="button" class="btn btn-primary" data-submit-ovl ${errors.length ? "disabled" : ""}>${t("submitAndExport")}</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= MODE B2: SCORE v2.5 BLIND EVALUATION ================= */
  function renderScoreMode(obj, cutoff) {
    const formKey = `${obj.id}__${cutoff.date}`;
    const form = getScoreForm(formKey);
    const chips = getChips(obj.id);

    const leafSpec = [
      { key: "d1a", labelZh: "D1a 科学后果深度", labelEn: "D1a Scientific Consequence Depth" },
      { key: "d1b", labelZh: "D1b 经证实的未满足需求", labelEn: "D1b Documented Unmet Need" },
      { key: "d2a", labelZh: "D2a 对象/机制独特性", labelEn: "D2a Object / Mechanism Distinctiveness" },
      { key: "d2b", labelZh: "D2b 克服既有约束幅度", labelEn: "D2b Constraint Overcome Magnitude" },
      { key: "d3a", labelZh: "D3a 实质增量幅度", labelEn: "D3a Substantive Advance Magnitude" },
      { key: "d3b", labelZh: "D3b 经实证支撑范围", labelEn: "D3b Empirically Supported Scope" }
    ];

    const g3Max = form.isTwoHop ? 2 : 4;
    if (form.g3 > g3Max) form.g3 = g3Max;

    return `
      <div class="eval-2pane">
        ${renderReaderPane(obj, cutoff)}

        <div class="pane">
          <div class="pane-head">
            <h2 class="pane-title">${t("scoreFormTitle")}</h2>
            <div class="seg-strip">
              <button type="button" class="${state.scoreSubTab === "direct" ? "active" : ""}" data-score-subtab="direct">${state.lang === "zh" ? "自身 D1-D3 & W" : "Direct D1-D3"}</button>
              <button type="button" class="${state.scoreSubTab === "downstream" ? "active" : ""}" data-score-subtab="downstream">${state.lang === "zh" ? "下游 G1-G3" : "Downstream"}</button>
            </div>
          </div>

          <div class="pane-body">
            ${state.scoreSubTab === "direct" ? `
              ${leafSpec.map((item) => `
                <div class="form-section" style="padding-bottom:11px; margin-bottom:11px;">
                  <div class="form-heading">${state.lang === "zh" ? item.labelZh : item.labelEn}</div>
                  <div class="seg-strip">
                    ${[0, 1, 2, 3, 4, 5].map((n) => `
                      <button type="button" class="${form[item.key] === n ? "active" : ""}" data-score-set="${item.key}" data-val="${n}">${n}</button>
                    `).join("")}
                  </div>
                </div>
              `).join("")}

              <div class="form-section">
                <div class="form-heading">W · Evidence Support Multiplier (ω)</div>
                <div class="seg-strip">
                  ${[
                    { k: "W0", v: "0.00" },
                    { k: "W1", v: "0.35" },
                    { k: "W2", v: "0.65" },
                    { k: "W3", v: "0.90" },
                    { k: "W4", v: "1.00" }
                  ].map((w) => `
                    <button type="button" class="${form.w === w.k ? "active" : ""}" data-score-w="${w.k}">${w.k}</button>
                  `).join("")}
                </div>
                <div class="editorial-note">
                  ${state.lang === "zh"
                    ? "防通胀规则：仅在榜单上跑新模型绝不算 W4；覆盖多学科不等同于解决科学问题，不得仅因学科数量多给 D3a = 5。"
                    : "Guardrail: Running new models on a benchmark never unlocks W4; multi-domain coverage alone never grants D3a = 5."}
                </div>
              </div>
            ` : `
              <div class="form-section">
                <div class="form-heading">${state.lang === "zh" ? "CiTO 实质使用关系（仅认 Methods / Results / Proofs 段）" : "CiTO Relation (Methods / Results / Proofs only)"}</div>
                <select class="input-select" data-score-select="branchCito">
                  <option value="cito:usesMethodIn" ${form.branchCito === "cito:usesMethodIn" ? "selected" : ""}>cito:usesMethodIn (U_gen)</option>
                  <option value="cito:usesDataFrom" ${form.branchCito === "cito:usesDataFrom" ? "selected" : ""}>cito:usesDataFrom (U_gen)</option>
                  <option value="cito:usesConclusionsFrom" ${form.branchCito === "cito:usesConclusionsFrom" ? "selected" : ""}>cito:usesConclusionsFrom (U_gen)</option>
                  <option value="cito:extends" ${form.branchCito === "cito:extends" ? "selected" : ""}>cito:extends (U_gen)</option>
                </select>
              </div>

              ${[
                { k: "g1", zh: "G1 反事实依赖必要性", en: "G1 Counterfactual Dependence", max: 4 },
                { k: "g2", zh: "G2 下游能力跃迁幅度", en: "G2 Downstream Capability Leap", max: 4 },
                { k: "g3", zh: `G3 父对象归因强度 (上限 ${g3Max})`, en: `G3 Parent Attribution (max ${g3Max})`, max: g3Max }
              ].map((g) => `
                <div class="form-section" style="padding-bottom:11px; margin-bottom:11px;">
                  <div class="form-heading">${state.lang === "zh" ? g.zh : g.en}</div>
                  <div class="seg-strip">
                    ${[0, 1, 2, 3, 4].map((n) => `
                      <button type="button" class="${form[g.k] === n ? "active" : ""}" data-score-set="${g.k}" data-val="${n}" ${n > g.max ? "disabled" : ""}>${n}</button>
                    `).join("")}
                  </div>
                </div>
              `).join("")}

              <label class="checklist-row">
                <input type="checkbox" data-score-twohop ${form.isTwoHop ? "checked" : ""} />
                <span>${state.lang === "zh" ? "经 >= 2 跳外部传递（自动封顶 G3 <= 2）" : "Multi-hop >= 2 transfer (caps G3 <= 2)"}</span>
              </label>

              <div class="form-section" style="margin-top:12px;">
                <label class="field-label">${state.lang === "zh" ? "学科三级码（限定 01-11，已屏蔽 01.04 通用桶）" : "Discipline Tertiary Code (01-11 only; 01.04 excluded)"}</label>
                <select class="input-select" data-score-select="subDiscipline">
                  ${DATA.subDisciplines.map((d) => `<option value="${escapeHtml(d)}" ${form.subDiscipline === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
                </select>
              </div>
            `}
          </div>

          <div class="validation-bar">
            <div class="${chips.length ? "tone-ok" : "tone-danger"}">
              ${chips.length
                ? (state.lang === "zh" ? `已关联 ${chips.length} 条证据，作为独立参考记录提交` : `${chips.length} evidence items linked (independent reference record)`)
                : (state.lang === "zh" ? "请先在左栏存至少 1 条证据" : "Pin at least 1 evidence item")}
            </div>
            <button type="button" class="btn btn-primary" data-submit-score ${chips.length ? "" : "disabled"}>${t("submitAndExport")}</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= MODE C: CONFLICTS & DIFF ================= */
  function renderConflictMode(obj) {
    if (!obj.conflicts.length) {
      return `<div class="content-pad"><p class="form-help">${t("conflictEmpty")}</p></div>`;
    }
    const conf = obj.conflicts[state.conflictIndex] || obj.conflicts[0];
    const isBR = conf.type === "b_r_revision";

    return `
      <div class="workspace-toolbar">
        <div class="seg-strip">
          ${obj.conflicts.map((c, idx) => `
            <button type="button" class="${idx === state.conflictIndex ? "active" : ""}" data-conflict-idx="${idx}">
              ${c.type === "unit_lock" ? (state.lang === "zh" ? "评估单元锁卡" : "Unit Scope Lock") : c.type === "b_r_revision" ? (state.lang === "zh" ? "跨年修订审批" : "Cross-Year Revision") : (state.lang === "zh" ? "双评仲裁会审" : "Reviewer Arbitration")}
              (${c.status === "resolved" ? "Locked" : "Open"})
            </button>
          `).join("")}
        </div>
        <span class="tabular">${state.lang === "zh" ? "评估截止日：" : "Evaluation Date: "}${escapeHtml(conf.cutoff)} · ${escapeHtml(conf.reasonCode)}</span>
      </div>

      <div class="content-pad">
        <h2 class="article-title" style="margin-bottom:6px;">
          ${escapeHtml(state.lang === "zh" ? conf.titleZh : conf.titleEn)}
        </h2>
        <p class="form-help">${state.lang === "zh" ? "左右并排对比匿名评委差异，并填写可追溯裁决理由。" : "Compare anonymized evaluations side by side and record an auditable rationale."}</p>

        ${isBR ? `
          <div class="diff-split">
            <div class="diff-col">
              <h3>Prior Locked State (${escapeHtml(conf.priorCutoff)})</h3>
              <div class="diff-field"><strong>Locked Status</strong>${escapeHtml(conf.priorState)}</div>
            </div>
            <div class="diff-col">
              <h3>Proposed Cross-Year Update (${escapeHtml(conf.cutoff)})</h3>
              <div class="diff-field"><strong>Proposed Status</strong>${escapeHtml(conf.proposedState)}</div>
              <div class="diff-field"><strong>New Dated Evidence</strong>${escapeHtml(conf.changeSummary)} (${escapeHtml(conf.evidenceRef)})</div>
            </div>
          </div>

          <label class="field-label">${state.lang === "zh" ? "修订依据类型" : "Revision Basis"}</label>
          <select class="input-select" id="brModeSelect" style="max-width:320px;">
            ${conf.allowedModes.map((m) => `<option value="${m}">${m}</option>`).join("")}
          </select>
        ` : `
          <div class="diff-split">
            <div class="diff-col">
              <h3>${escapeHtml(conf.raterA.slot)}</h3>
              <div class="diff-field"><strong>Core Claim / Assessment</strong>${escapeHtml(conf.raterA.coreClaim)}</div>
              <div class="diff-field"><strong>Scope In</strong>${escapeHtml(conf.raterA.scopeIn)}</div>
              <div class="diff-field"><strong>Scope Out</strong>${escapeHtml(conf.raterA.scopeOut)}</div>
              <div class="diff-field"><strong>Evidence</strong>${escapeHtml(conf.raterA.evidenceRef)}</div>
            </div>
            <div class="diff-col">
              <h3>${escapeHtml(conf.raterB.slot)}</h3>
              <div class="diff-field"><strong>Core Claim / Assessment</strong>${escapeHtml(conf.raterB.coreClaim)}</div>
              <div class="diff-field"><strong>Scope In</strong>${escapeHtml(conf.raterB.scopeIn)}</div>
              <div class="diff-field"><strong>Scope Out</strong>${escapeHtml(conf.raterB.scopeOut)}</div>
              <div class="diff-field"><strong>Evidence</strong>${escapeHtml(conf.raterB.evidenceRef)}</div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:18px; margin-bottom:10px;">
            <label class="checklist-row"><input type="radio" name="verdictChoice" value="accept_a" checked /> ${state.lang === "zh" ? "采信独立评审员 A" : "Accept Reviewer A"}</label>
            <label class="checklist-row"><input type="radio" name="verdictChoice" value="accept_b" /> ${state.lang === "zh" ? "采信独立评审员 B" : "Accept Reviewer B"}</label>
            <label class="checklist-row"><input type="radio" name="verdictChoice" value="synthesize" /> ${state.lang === "zh" ? "综合修订并锁定" : "Synthesize & Lock"}</label>
          </div>
        `}

        <label class="field-label">${state.lang === "zh" ? "裁决理由 (必填，写入审计日志)" : "Adjudication Rationale (Required)"}</label>
        <textarea class="input-textarea" id="conflictRationale" placeholder="${state.lang === "zh" ? "说明依据的原文段落与适用边界..." : "Cite grounded passages and scope boundaries..."}"></textarea>

        <label class="field-label">${state.lang === "zh" ? "少数派意见保留 (Minority Opinion，可选)" : "Minority Opinion (Optional)"}</label>
        <textarea class="input-textarea" id="conflictMinority" style="min-height:52px;" placeholder="${state.lang === "zh" ? "若存在合理学术分歧，在此如实留档..." : "Document dissenting reasoning if applicable..."}"></textarea>

        <div class="action-bar">
          <button type="button" class="btn btn-primary" data-resolve-conflict="${conf.id}">${t("resolveLock")}</button>
        </div>
      </div>
    `;
  }

  /* ================= MODE D: LONGITUDINAL RECORD & CHALLENGES ================= */
  function renderTrajectorySvg(obj) {
    const W = 720, H = 176, padL = 40, padR = 26, padT = 22, padB = 30;
    const pts = obj.cutoffs;
    const xStep = pts.length > 1 ? (W - padL - padR) / (pts.length - 1) : 0;
    const coords = pts.map((c, i) => ({
      x: padL + i * xStep,
      y: padT + (1 - c.score / 100) * (H - padT - padB),
      c
    }));
    const poly = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%; max-width:740px; height:auto; display:block;" role="img" aria-label="Longitudinal SCORE trajectory">
        ${[0, 50, 100].map((v) => {
          const y = padT + (1 - v / 100) * (H - padT - padB);
          return `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e4e7" stroke-width="1" />
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#71717a">${v}</text>
          `;
        }).join("")}
        <polyline fill="none" stroke="#111113" stroke-width="2" points="${poly}" />
        ${coords.map((p) => {
          const isCur = p.c.date === state.cutoffDate;
          return `
            <circle cx="${p.x}" cy="${p.y}" r="${isCur ? 5 : 4}" fill="${isCur ? "#1d4ed8" : "#ffffff"}" stroke="${isCur ? "#1d4ed8" : "#111113"}" stroke-width="1.8" />
            <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#111113">${p.c.score.toFixed(1)}</text>
            <text x="${p.x}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#71717a">${p.c.label}</text>
          `;
        }).join("")}
      </svg>
    `;
  }

  function renderRecordMode(obj) {
    return `
      <div class="content-pad">
        <h2 class="article-title" style="margin-bottom:8px;">
          ${state.lang === "zh" ? "纵贯演化轨迹与历史快照" : "Longitudinal Trajectory & Versioned Snapshots"}
        </h2>
        <div class="trajectory-wrap">
          ${renderTrajectorySvg(obj)}
        </div>

        <div style="overflow-x:auto; margin-bottom:28px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Cutoff</th>
                <th>Milestone</th>
                <th>SCORE</th>
                <th>W</th>
                <th>U_dir / U_gen</th>
                <th>OVL (Universal)</th>
                <th>OVL (Local)</th>
              </tr>
            </thead>
            <tbody>
              ${obj.cutoffs.map((c) => `
                <tr>
                  <td><strong>${escapeHtml(c.date)}</strong></td>
                  <td>${escapeHtml(c.milestone)}</td>
                  <td><strong>${c.score.toFixed(2)}</strong></td>
                  <td>${escapeHtml(c.w)}</td>
                  <td>${c.uDir.toFixed(3)} / ${c.uGen.toFixed(3)}</td>
                  <td>${escapeHtml(c.ovl)}</td>
                  <td>${escapeHtml(c.ovlLocal)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <h3 style="margin:0 0 6px; font-size:var(--text-heading);">
          ${state.lang === "zh" ? "外部申诉与 Child Run 修订谱系" : "External Challenges & Child Run Lineage"}
        </h3>
        <p class="form-help">
          ${state.lang === "zh"
            ? "批准申诉保留原 Parent Run 账本不变，通过 CorrectionRecord 派生新版本号的 Child Run。"
            : "Approved challenges preserve the immutable Parent Run and spawn a versioned Child Run via CorrectionRecord."}
        </p>

        ${obj.challenges.length === 0 ? `<p class="form-help">No active challenges for this object.</p>` : obj.challenges.map((ch) => `
          <div class="challenge-item">
            <div class="triage-row-meta" style="margin-bottom:6px;">
              <span><strong>${escapeHtml(ch.id)}</strong> · Target cutoff: ${escapeHtml(ch.targetCutoff)} · ${escapeHtml(ch.submitter)}</span>
              <span class="${ch.childRunId ? "tone-ok" : "tone-warn"}">
                ${ch.childRunId ? `Approved -> ${escapeHtml(ch.childRunId)}` : "Under Review"}
              </span>
            </div>
            <p style="margin:0 0 10px; max-width:65ch;">${escapeHtml(ch.claim)}</p>
            <div style="font-size:var(--text-sm); color:var(--ink-muted); margin-bottom:10px;">
              Parent Run: <strong>${escapeHtml(ch.parentRunId)}</strong>
              ${ch.updatedPacketId ? ` → Updated Packet: <strong>${escapeHtml(ch.updatedPacketId)}</strong>` : ""}
              ${ch.childRunId ? ` → Child Run: <strong class="tone-ok">${escapeHtml(ch.childRunId)}</strong>` : ""}
              · ${state.lang === "zh" ? "截止日前证据核验：" : "Pre-cutoff verification: "}${ch.evidenceCheckCutoffOk ? (state.lang === "zh" ? "通过（早于评估截止日）" : "Passed (prior to cutoff date)") : "Pending"}
            </div>
            ${ch.childRunId ? "" : `
              <button type="button" class="btn btn-primary" data-approve-challenge="${ch.id}">${t("approveChildRun")}</button>
            `}
          </div>
        `).join("")}

        <div style="margin-top:24px; padding-top:20px; border-top:1px solid var(--border);">
          <div class="form-heading">${t("newChallengeTitle")}</div>
          <textarea class="input-textarea" id="newChallengeInput" placeholder="${state.lang === "zh" ? "输入针对当前评估截止日的漏引证据 DOI 或事实更正说明..." : "Enter missing pre-cutoff DOI or factual correction claim..."}"></textarea>
          <div class="action-bar" style="border-top:none; padding-top:10px;">
            <button type="button" class="btn" data-submit-challenge>${t("submitChallenge")}</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ================= AUDIT VIEW ================= */
  function renderAuditView() {
    const m = DATA.auditMetrics.cohortSummary;
    const elapsedSec = Math.max(1, Math.round((Date.now() - state.sessionStats.startedAt) / 1000));

    return `
      <main class="audit-shell">
        <h1 class="object-title">${t("auditTitle")}</h1>
        <p class="object-subtitle">${t("auditSub")}</p>

        <div class="metric-row">
          <div class="metric-cell">
            <div class="metric-label">Krippendorff's α (Point Score)</div>
            <div class="metric-value">${m.alphaPoint.toFixed(4)}</div>
          </div>
          <div class="metric-cell">
            <div class="metric-label">Krippendorff's α (U_dir / U_gen)</div>
            <div class="metric-value">${m.alphaUDir.toFixed(3)} / ${m.alphaUGen.toFixed(3)}</div>
          </div>
          <div class="metric-cell">
            <div class="metric-label">MC Weight Perturbation ρ (N=2,000)</div>
            <div class="metric-value">${m.mcSpearman.toFixed(4)}</div>
          </div>
          <div class="metric-cell">
            <div class="metric-label">${state.lang === "zh" ? "人工复核累计操作" : "Human Review Actions"}</div>
            <div class="metric-value">${state.sessionStats.triaged + state.sessionStats.evaluationsSubmitted + state.sessionStats.conflictsResolved}</div>
          </div>
        </div>

        <h2 style="margin:0 0 12px; font-size:var(--text-heading);">
          ${state.lang === "zh" ? "学科覆盖与人机一致率明细（屏蔽 01.04 通用桶）" : "Domain Coverage & Reliability Breakdown (01.04 excluded)"}
        </h2>
        <div style="overflow-x:auto; margin-bottom:24px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Discipline</th>
                <th>Paired Cutoffs</th>
                <th>Agreement α</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.auditMetrics.domainCoverage.map((d) => `
                <tr>
                  <td><strong>${d.code}</strong></td>
                  <td>${state.lang === "zh" ? d.nameZh : d.nameEn}</td>
                  <td>${d.paired}</td>
                  <td>${d.alpha.toFixed(2)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="form-heading">${state.lang === "zh" ? "人工复核工作量记录" : "Human Review Activity Log"}</div>
        <p class="form-help tabular">
          Elapsed: ${elapsedSec}s · Triaged: ${state.sessionStats.triaged} · Packets updated: ${state.sessionStats.packetsUpdated} · Blind evaluations: ${state.sessionStats.evaluationsSubmitted} · Conflicts locked: ${state.sessionStats.conflictsResolved} · Child Runs: ${state.sessionStats.childRunsSpawned}
        </p>
      </main>
    `;
  }

  /* ================= EVENTS ================= */
  function handleTriageDecision(action, reason) {
    const obj = currentObject();
    const items = obj.triageItems;
    const idx = items.findIndex((i) => i.id === state.selectedTriageId);
    const item = items[idx];
    if (!item) return;

    if (action === "exclude_prompt") {
      state.pendingExclusionFor = item.id;
      render();
      return;
    }

    item.status = action;
    item.exclusionReason = reason || "";
    state.pendingExclusionFor = null;
    state.sessionStats.triaged += 1;

    const next = items[(idx + 1) % items.length];
    if (next) state.selectedTriageId = next.id;
    showToast(`${item.id} -> ${action}${reason ? ` (${reason})` : ""}`);
    render();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.onclick = () => { state.view = btn.dataset.view; render(); };
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.onclick = () => { state.lang = btn.dataset.lang; render(); };
    });
    document.querySelectorAll("[data-select-object]").forEach((btn) => {
      btn.onclick = () => {
        const nextObj = DATA.objects.find((o) => o.id === btn.dataset.selectObject);
        if (!nextObj) return;
        state.objectId = nextObj.id;
        state.cutoffDate = nextObj.defaultCutoff;
        state.selectedTriageId = nextObj.triageItems[0] ? nextObj.triageItems[0].id : null;
        state.activeDocIndex = 0;
        state.conflictIndex = 0;
        state.pendingExclusionFor = null;
        render();
      };
    });
    document.querySelectorAll("[data-select-cutoff]").forEach((btn) => {
      btn.onclick = () => { if (!btn.disabled) { state.cutoffDate = btn.dataset.selectCutoff; render(); } };
    });
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.onclick = () => { state.mode = btn.dataset.mode; state.pendingExclusionFor = null; render(); };
    });

    document.querySelectorAll("[data-triage-select]").forEach((btn) => {
      btn.onclick = () => {
        state.selectedTriageId = btn.dataset.triageSelect;
        state.pendingExclusionFor = null;
        state.addingSupplement = false;
        render();
      };
    });
    document.querySelectorAll("[data-toggle-supplement]").forEach((btn) => {
      btn.onclick = () => {
        state.addingSupplement = !state.addingSupplement;
        state.pendingExclusionFor = null;
        render();
      };
    });
    const submitSuppBtn = document.querySelector("[data-submit-supplement]");
    if (submitSuppBtn) {
      submitSuppBtn.onclick = () => {
        const obj = currentObject();
        const cutoff = currentCutoffObj(obj);
        const title = (document.getElementById("suppTitle") || {}).value.trim();
        const date = (document.getElementById("suppDate") || {}).value.trim();
        const doi = (document.getElementById("suppDoi") || {}).value.trim() || "manual-submission";
        const source = (document.getElementById("suppSource") || {}).value.trim() || "Human Supplement";
        const section = (document.getElementById("suppSection") || {}).value.trim() || "Methods";
        const excerpt = (document.getElementById("suppExcerpt") || {}).value.trim();
        const kindStatus = (document.getElementById("suppKind") || {}).value || "included";
        if (!title || !excerpt) {
          showToast(state.lang === "zh" ? "请填写文献标题和关键原文摘录" : "Please enter title and verbatim excerpt");
          return;
        }
        if (date && date > cutoff.date) {
          showToast(state.lang === "zh" ? `日期 ${date} 晚于当前切片 ${cutoff.date}，禁止纳入` : `Date ${date} exceeds cutoff ${cutoff.date}`);
          return;
        }
        const newVer = bumpPacketVersion(obj.id, cutoff.date);
        const newId = `TR-SUPP-${obj.triageItems.length + 1}`;
        obj.triageItems.unshift({
          id: newId,
          kind: kindStatus === "omega" ? "corroboration" : "downstream",
          year: date || cutoff.date,
          cutoffMin: cutoff.date,
          source,
          doi,
          title,
          section,
          page: "PAGE 1",
          matchedTokens: obj.identifiers.slice(0, 2),
          excerpt,
          status: kindStatus,
          exclusionReason: "",
          humanSupplemented: true
        });
        state.selectedTriageId = newId;
        state.addingSupplement = false;
        showToast(state.lang === "zh" ? `已生成新版资料包 PKT-${cutoff.date.slice(0, 4)}-v${newVer} 并加入重评队列` : `Created updated packet PKT-${cutoff.date.slice(0, 4)}-v${newVer}`);
        render();
      };
    }
    document.querySelectorAll("[data-triage-action]").forEach((btn) => {
      btn.onclick = () => handleTriageDecision(btn.dataset.triageAction);
    });
    document.querySelectorAll("[data-confirm-exclude]").forEach((btn) => {
      btn.onclick = () => handleTriageDecision("excluded", btn.dataset.confirmExclude);
    });
    document.querySelectorAll("[data-triage-note]").forEach((el) => {
      el.oninput = () => {
        const item = currentObject().triageItems.find((i) => i.id === el.dataset.triageNote);
        if (item) item.note = el.value;
      };
    });

    document.querySelectorAll("[data-doc-tab]").forEach((btn) => {
      btn.onclick = () => { state.activeDocIndex = Number(btn.dataset.docTab); render(); };
    });
    document.querySelectorAll("[data-pin-passage]").forEach((btn) => {
      btn.onclick = () => {
        const obj = currentObject();
        const doc = obj.documents[state.activeDocIndex] || obj.documents[0];
        const p = doc.passages.find((x) => x.id === btn.dataset.pinPassage);
        if (!p) return;
        const chips = getChips(obj.id);
        const existing = chips.find((c) => c.passageId === p.id);
        if (existing) { showToast(`${existing.id} already pinned.`); return; }
        const newId = `E${chips.length + 1}`;
        chips.push({ id: newId, passageId: p.id, page: p.page, section: p.section, quote: p.text });
        const ovl = getOvlForm(`${obj.id}__${state.cutoffDate}`, obj);
        if (!ovl.boundEvidence.includes(newId)) ovl.boundEvidence.push(newId);
        showToast(`Pinned ${newId} (${p.page})`);
        render();
      };
    });
    document.querySelectorAll("[data-jump-passage]").forEach((el) => {
      el.onclick = () => {
        const target = document.getElementById(`passage-${el.dataset.jumpPassage}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("flash");
          setTimeout(() => target.classList.remove("flash"), 800);
        }
      };
    });

    const obj = currentObject();
    const formKey = `${obj.id}__${state.cutoffDate}`;

    document.querySelectorAll("[data-ovl-field]").forEach((el) => {
      el.oninput = () => { getOvlForm(formKey, obj)[el.dataset.ovlField] = el.value; };
    });
    document.querySelectorAll("[data-ovl-set]").forEach((btn) => {
      btn.onclick = () => { getOvlForm(formKey, obj)[btn.dataset.ovlSet] = btn.dataset.val; render(); };
    });
    document.querySelectorAll("[data-ovl-check]").forEach((el) => {
      el.onchange = () => { getOvlForm(formKey, obj).oChecks[el.dataset.ovlCheck] = el.checked; render(); };
    });
    document.querySelectorAll("[data-ovl-vcheck]").forEach((el) => {
      el.onchange = () => { getOvlForm(formKey, obj).vChecks[el.dataset.ovlVcheck] = el.checked; render(); };
    });
    document.querySelectorAll("[data-ovl-bool]").forEach((el) => {
      el.onchange = () => { getOvlForm(formKey, obj)[el.dataset.ovlBool] = el.checked; render(); };
    });
    document.querySelectorAll("[data-f-select]").forEach((el) => {
      el.onchange = () => { getOvlForm(formKey, obj).fMatrix[el.dataset.fSelect] = el.value; };
    });
    document.querySelectorAll("[data-ovl-select]").forEach((el) => {
      el.onchange = () => { getOvlForm(formKey, obj)[el.dataset.ovlSelect] = el.value; };
    });
    document.querySelectorAll("[data-toggle-ovl-chip]").forEach((btn) => {
      btn.onclick = () => {
        const form = getOvlForm(formKey, obj);
        const cid = btn.dataset.toggleOvlChip;
        const i = form.boundEvidence.indexOf(cid);
        if (i >= 0) form.boundEvidence.splice(i, 1);
        else form.boundEvidence.push(cid);
        render();
      };
    });

    const ovlSubmit = document.querySelector("[data-submit-ovl]");
    if (ovlSubmit) {
      ovlSubmit.onclick = () => {
        const form = getOvlForm(formKey, obj);
        state.sessionStats.evaluationsSubmitted += 1;
        downloadJson(`${obj.id}__${state.cutoffDate}__ovl_rater_record.json`, {
          record_type: "rater_record",
          schema_version: "ai4s_ovl_human_record",
          object_id: obj.id,
          as_of: state.cutoffDate,
          stage: "human_expert",
          unit_card: { core_claim: form.coreClaim },
          o_assessment: { level: form.oLevel, checklist: form.oChecks },
          v_assessment: { level: form.vLevel, checklist: form.vChecks },
          l_assessment: { level: form.lLevel, ai_changed_path: form.aiChangedPath, decision_right_functions: form.fMatrix },
          integrity_blocker: form.integrityBlocker,
          evidence_ledger: getChips(obj.id).filter((c) => form.boundEvidence.includes(c.id)),
          submitted_at: new Date().toISOString()
        });
        showToast(state.lang === "zh" ? "已校验并导出 OVL 评审记录" : "Validated & exported OVL record");
      };
    }

    document.querySelectorAll("[data-score-subtab]").forEach((btn) => {
      btn.onclick = () => { state.scoreSubTab = btn.dataset.scoreSubtab; render(); };
    });
    document.querySelectorAll("[data-score-set]").forEach((btn) => {
      btn.onclick = () => { if (!btn.disabled) { getScoreForm(formKey)[btn.dataset.scoreSet] = Number(btn.dataset.val); render(); } };
    });
    document.querySelectorAll("[data-score-w]").forEach((btn) => {
      btn.onclick = () => { getScoreForm(formKey).w = btn.dataset.scoreW; render(); };
    });
    document.querySelectorAll("[data-score-select]").forEach((el) => {
      el.onchange = () => { getScoreForm(formKey)[el.dataset.scoreSelect] = el.value; };
    });
    const twoHop = document.querySelector("[data-score-twohop]");
    if (twoHop) {
      twoHop.onchange = () => { getScoreForm(formKey).isTwoHop = twoHop.checked; render(); };
    }

    const scoreSubmit = document.querySelector("[data-submit-score]");
    if (scoreSubmit) {
      scoreSubmit.onclick = () => {
        const form = getScoreForm(formKey);
        state.sessionStats.evaluationsSubmitted += 1;
        downloadJson(`${obj.id}__${state.cutoffDate}__score_human_review.json`, {
          record_type: "score_human_review",
          schema_version: "ai4s_score_human_record",
          score_eligibility: "independent_reference",
          object_id: obj.id,
          as_of: state.cutoffDate,
          direct_leaves: { D1a: form.d1a, D1b: form.d1b, D2a: form.d2a, D2b: form.d2b, D3a: form.d3a, D3b: form.d3b },
          w_tier: form.w,
          downstream_branch: { cito: form.branchCito, G1: form.g1, G2: form.g2, G3: form.g3, multi_hop_capped: form.isTwoHop, sub_discipline: form.subDiscipline },
          evidence_ledger: getChips(obj.id),
          submitted_at: new Date().toISOString()
        });
        showToast(state.lang === "zh" ? "已导出 SCORE 评审记录" : "Exported SCORE evaluation record");
      };
    }

    document.querySelectorAll("[data-conflict-idx]").forEach((btn) => {
      btn.onclick = () => { state.conflictIndex = Number(btn.dataset.conflictIdx); render(); };
    });
    document.querySelectorAll("[data-resolve-conflict]").forEach((btn) => {
      btn.onclick = () => {
        const conf = obj.conflicts.find((c) => c.id === btn.dataset.resolveConflict);
        const rationale = (document.getElementById("conflictRationale") || {}).value || "";
        if (!rationale.trim()) {
          showToast(state.lang === "zh" ? "请先填写必填的裁决理由" : "Please enter the required rationale");
          return;
        }
        const minority = (document.getElementById("conflictMinority") || {}).value || "";
        const brMode = document.getElementById("brModeSelect") ? document.getElementById("brModeSelect").value : null;
        const choiceEl = document.querySelector('input[name="verdictChoice"]:checked');
        conf.status = "resolved";
        state.sessionStats.conflictsResolved += 1;
        downloadJson(`${obj.id}__${conf.id}__adjudication.json`, {
          conflict_id: conf.id,
          type: conf.type,
          object_id: obj.id,
          cutoff: conf.cutoff,
          approval_mode: brMode,
          verdict: choiceEl ? choiceEl.value : "approved",
          rationale: rationale.trim(),
          minority_opinion: minority.trim() || null,
          resolved_at: new Date().toISOString()
        });
        showToast(state.lang === "zh" ? "裁决已锁定并导出审批凭据" : "Decision locked & exported");
        render();
      };
    });

    document.querySelectorAll("[data-approve-challenge]").forEach((btn) => {
      btn.onclick = () => {
        const ch = obj.challenges.find((c) => c.id === btn.dataset.approveChallenge);
        if (!ch) return;
        const newVer = bumpPacketVersion(obj.id, ch.targetCutoff);
        ch.updatedPacketId = `PKT-${ch.targetCutoff.slice(0, 4)}-v${newVer}`;
        ch.childRunId = `${ch.parentRunId.replace("-P01", "")}-C01`;
        ch.status = "approved";
        state.sessionStats.childRunsSpawned += 1;
        showToast(`Updated ${ch.updatedPacketId} -> spawned ${ch.childRunId}`);
        render();
      };
    });

    const submitChallengeBtn = document.querySelector("[data-submit-challenge]");
    if (submitChallengeBtn) {
      submitChallengeBtn.onclick = () => {
        const input = document.getElementById("newChallengeInput");
        const val = input ? input.value.trim() : "";
        if (!val) {
          showToast(state.lang === "zh" ? "请输入申诉内容与证据 DOI" : "Enter challenge details and DOI");
          return;
        }
        obj.challenges.unshift({
          id: `CHL-${obj.id.slice(4, 7)}-${obj.challenges.length + 1}`,
          submittedAt: new Date().toISOString().slice(0, 10),
          targetCutoff: state.cutoffDate,
          submitter: "Logged-in Domain Reviewer",
          claim: val,
          evidenceCheckCutoffOk: true,
          status: "under_review",
          parentRunId: `RUN-${obj.id.slice(4, 7)}-${state.cutoffDate.slice(0, 4)}-P01`,
          childRunId: null
        });
        showToast(state.lang === "zh" ? "申诉已提交至复核队列" : "Challenge submitted");
        render();
      };
    }
  }

  document.addEventListener("keydown", (e) => {
    if (state.view !== "workbench" || state.mode !== "triage") return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    const key = e.key.toLowerCase();
    if (key === "i") handleTriageDecision("included");
    else if (key === "w") handleTriageDecision("omega");
    else if (key === "e") handleTriageDecision("exclude_prompt");
    else if (key === "m") handleTriageDecision("blocked");
  });

  render();
})();
