(function () {
  var BANK = window.JCODE_DAILY_BANK || {};
  var EXAMS = window.JCODE_EXAMS_CATALOG || [];
  var OPEN_EXAMS = window.JCODE_OPEN_EXAMS || {};
  var CLOUD_URL = 'https://jlpt.toolyoyo.com';

  var LS_LANG = 'jcode_lite_lang';
  var LS_LEVEL = 'jcode_lite_level';
  var LS_STREAK = 'jcode_lite_daily_streak';
  var LS_MISTAKES = 'jcode_lite_mistakes';
  var LS_CUSTOM = 'jcode_lite_custom_quiz';

  var I18N = {
    zh: {
      brandText: 'JLPT 开源离线版',
      cloudLink: '官方完整版 ↗',
      navCatalog: '题库目录',
      navMistakes: '错题重练',
      navCustom: 'AI 出题练习',
      cdKicker: 'JLPT 考试倒计时',
      cdToday: 'JLPT 考试日',
      cdDayUnit: '天',
      heroTitle: '把日语真题，<br>一道道做懂。',
      heroSub: 'GitHub 开源离线免费版：包含 N5–N1 每级 2 套完整开源真题（共 10 套 · 1,007 题 + 原卷扫描图）、250 道每日 10 题、本地错题重练与自定义 JSON 导题。逐题解析、原声听力与其余 107 套历年真题请前往官方云端版。',
      heroCtaDaily: '开始今日 10 题',
      heroCtaCatalog: '浏览 117 套真题目录 ↓',
      statFree: '道开源练习题（10 套真题 + 250 每日题）',
      statExams: '套官方历年真题索引',
      dailyTitle: '今日 10 题',
      dailySub: '每日热身',
      dailyStart: '开始打卡 ›',
      dailyDone: '今日已打卡 ✓',
      allLevels: '全部级别',
      allEras: '全部年代',
      onlyOpen: '🆓 开源离线可做 (10)',
      searchPh: '搜索年份、级别、卷号…',
      catalogNote: '共 {n} 套 · 其中每级 2 套最旧真题（共 10 套）可直接在开源离线版做题与判分；原声听力、逐题解析与其余 107 套托管于 jlpt.toolyoyo.com',
      openOfflineBadge: '🆓 开源离线完整卷',
      freeMockBadge: '🆓 官方免费模考',
      freeScanBadge: '📄 免费原卷 + 听力',
      backCatalog: '← 返回目录',
      gradeExam: '提交判分',
      resetExam: '重做本卷',
      examScoreLabel: '本卷得分',
      examUpsellBar: '原声听力与逐题详细解析请前往官方版：',
      openCloudExam: '在 jlpt.toolyoyo.com 打开本卷 ↗',
      scanLabel: '原卷扫描图',
      prevPage: '上一页',
      nextPage: '下一页',
      pageMissing: '请直接参考右侧题目文本或前往官方版查看。',
      dailyStreakToast: '🎉 今日 10 题打卡完成！连续学习 {n} 天',
      dailyErr: '题库暂未加载',
      close: '关闭',
      reroll: '换一组 10 题',
      next: '下一题 ›',
      finish: '查看结果',
      backHome: '返回首页',
      correct: '✓ 正确',
      wrong: '✕ 错题（已加入错题本）',
      explainUpsell: '详细考点解析与 117 套历年真题请前往官方版：',
      doneMsg: '今日打卡已完成，继续保持手感！',
      setMsg: '完成本组练习！',
      mistakesTitle: '本地错题重练',
      mistakesSub: '做错的题目会自动保存在你的浏览器本地（支持离线），随时重刷巩固。',
      mistakesEmpty: '目前还没有错题。去刷一组「今日 10 题」试试吧！',
      retryMistakes: '重练全部错题',
      clearAll: '清空错题本',
      removeOne: '已掌握 · 移除',
      customTitle: 'AI 专属练习生成器',
      customSub: '不会写代码也能用：复制指令发给 DeepSeek / 豆包 / ChatGPT 等任意 AI，把回复粘贴回来就能直接交互刷题（纯本地运行）。',
      aiStep1: '选择目标与题型，一键复制指令发给任意 AI',
      aiStep2: '把 AI 回复的内容直接粘贴到下方（无需去掉多余文字）',
      aiCopyPrompt: '📋 复制 AI 出题指令',
      aiCopiedToast: '✅ 已复制指令！去任意 AI 工具粘贴发送，再把回复贴回第 2 步即可',
      aiPastePh: '把 DeepSeek / 豆包 / ChatGPT / Kimi 等 AI 生成的整段回复直接粘贴到这里…',
      aiFocusAll: '综合（词汇+语法）',
      aiFocusVocab: '文字词汇 / 汉字读音',
      aiFocusGrammar: '高频语法',
      loadSample: '试做示例题目',
      uploadFile: '导入 .json 文件',
      startCustom: '✨ 生成互动练习并开始做题',
      customSavedToast: '已解析 {n} 道 AI 练习题，开始做题！',
      customErrToast: '未识别到有效题目，请确认已完整粘贴 AI 生成的回复内容',
      examModalTitle: '前往官方云端版做完整真题',
      examModalBody: '为尊重官方版权与提供流畅的原声听力、逐题判分与错题本同步，117 套 2010–2026 历年真题原卷托管在 JCode 官方云端版：',
      examModalBtn: '去 jlpt.toolyoyo.com 打开本卷 ↗',
      footLeft: 'JCode JLPT Lite（开源离线版）· 下载 ZIP 双击 index.html 即可离线运行',
      footRight: '官方完整版（117 套真题 + 听力 + 模考）：'
    },
    en: {
      brandText: 'JLPT Open Lite',
      cloudLink: 'Full Cloud Edition ↗',
      navCatalog: 'Past Papers',
      navMistakes: 'Mistakes',
      navCustom: 'AI Practice',
      cdKicker: 'JLPT Exam Countdown',
      cdToday: 'JLPT Exam Day',
      cdDayUnit: 'days',
      heroTitle: 'Master JLPT<br>One Question at a Time.',
      heroSub: 'Open-source offline edition: 10 full open-source past papers (2 oldest per level, 1,007 Qs + scans), 250 Daily 10 Qs, local mistake review, and custom JSON import. Visit the cloud edition for audio, detailed explanations, and all 117 papers.',
      heroCtaDaily: 'Start Daily 10',
      heroCtaCatalog: 'Browse 117 Past Papers ↓',
      statFree: 'Open-Source Practice Qs (10 Papers + Daily)',
      statExams: 'Official Past Papers Index',
      dailyTitle: 'Daily 10',
      dailySub: 'Daily Warm-up',
      dailyStart: 'Start ›',
      dailyDone: 'Done Today ✓',
      allLevels: 'All Levels',
      allEras: 'All Years',
      onlyOpen: '🆓 Open Offline (10)',
      searchPh: 'Search year, level, exam ID…',
      catalogNote: '{n} papers · The 2 oldest papers per level (10 total) are playable offline right here; listening audio, detailed explanations & remaining 107 papers are on jlpt.toolyoyo.com',
      openOfflineBadge: '🆓 Open Offline Paper',
      freeMockBadge: '🆓 Cloud Free Mock',
      freeScanBadge: '📄 Free Scans + Audio',
      backCatalog: '← Back to Catalog',
      gradeExam: 'Grade Exam',
      resetExam: 'Reset',
      examScoreLabel: 'Score',
      examUpsellBar: 'Listening audio & detailed explanations are on JCode Cloud:',
      openCloudExam: 'Open on jlpt.toolyoyo.com ↗',
      scanLabel: 'Original Paper Scan',
      prevPage: 'Prev',
      nextPage: 'Next',
      pageMissing: 'Refer to the question text or open on JCode Cloud.',
      dailyStreakToast: '🎉 Daily 10 completed! {n}-day streak',
      dailyErr: 'Question bank not loaded',
      close: 'Close',
      reroll: 'New Set (10 Qs)',
      next: 'Next ›',
      finish: 'View Summary',
      backHome: 'Back Home',
      correct: '✓ Correct',
      wrong: '✕ Wrong (Saved to Mistakes)',
      explainUpsell: 'Detailed explanations & 117 past papers on: ',
      doneMsg: 'Daily goal completed! Keep the momentum going.',
      setMsg: 'Practice set completed!',
      mistakesTitle: 'Local Mistake Review',
      mistakesSub: 'Incorrect answers are automatically saved locally in your browser (works offline) for quick retry.',
      mistakesEmpty: 'No saved mistakes yet. Try a Daily 10 warm-up set!',
      retryMistakes: 'Retry All Mistakes',
      clearAll: 'Clear All',
      removeOne: 'Mastered · Remove',
      customTitle: 'AI Custom Practice Generator',
      customSub: 'No coding needed: copy the prompt to ChatGPT / DeepSeek / Claude, paste the reply back here, and practice interactively offline.',
      aiStep1: 'Choose level & topic, then copy the prompt to any AI',
      aiStep2: 'Paste the AI reply below (extra text or markdown fences are cleaned automatically)',
      aiCopyPrompt: '📋 Copy AI Prompt',
      aiCopiedToast: '✅ Prompt copied! Send it to any AI, then paste the reply into Step 2',
      aiPastePh: 'Paste the full reply from ChatGPT / DeepSeek / Claude here…',
      aiFocusAll: 'Mixed (Vocab + Grammar)',
      aiFocusVocab: 'Kanji & Vocabulary',
      aiFocusGrammar: 'Grammar Patterns',
      loadSample: 'Load Sample',
      uploadFile: 'Import .json',
      startCustom: '✨ Start Interactive Practice',
      customSavedToast: 'Loaded {n} questions — let’s practice!',
      customErrToast: 'Could not find valid questions. Please paste the complete AI reply.',
      examModalTitle: 'Open Full Past Paper on Cloud Edition',
      examModalBody: 'To respect exam copyrights and deliver original scans, listening audio, auto-grading, and cloud sync, all 117 official past papers (2010–2026) are hosted on JCode Cloud:',
      examModalBtn: 'Open on jlpt.toolyoyo.com ↗',
      footLeft: 'JCode JLPT Lite (Open-Source Offline) · Works via file:// or GitHub Pages',
      footRight: 'Full Edition (117 Past Papers + Audio): '
    }
  };

  var state = {
    lang: (function () {
      try {
        var saved = localStorage.getItem(LS_LANG);
        if (saved === 'zh' || saved === 'en') return saved;
      } catch (e) {}
      return /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
    })(),
    view: 'catalog',
    level: 'ALL',
    era: 'ALL',
    onlyOpen: false,
    q: '',
    aiLevel: 'N3',
    aiFocus: 'all',
    aiCount: 10,
    activeExamId: null,
    examSec: 0,
    examPaper: 'paper0',
    examPage: 1,
    examAnswers: {},
    examGraded: false,
    targetLevel: (function () {
      try { return localStorage.getItem(LS_LEVEL) || 'N2'; } catch (e) { return 'N2'; }
    })()
  };

  var cdTimer = null;

  function t(key, vars) {
    var str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace('{' + k + '}', String(vars[k]));
      });
    }
    return str;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }

  function localDayKey(d) {
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    return y + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function dailySummary() {
    var now = new Date(), today = localDayKey(now);
    var yest = localDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    var st = loadJSON(LS_STREAK, {});
    var keys = st.today === today && Array.isArray(st.keys) ? st.keys : [];
    var active = (st.lastCompleted === today || st.lastCompleted === yest) ? (Number(st.streak) || 0) : 0;
    return { count: Math.min(10, keys.length), done: st.lastCompleted === today, streak: active };
  }

  function recordDailyAnswer(id) {
    var now = new Date(), today = localDayKey(now);
    var yest = localDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    var st = loadJSON(LS_STREAK, {});
    if (st.today !== today) {
      st.today = today;
      st.keys = [];
      if (st.lastCompleted !== today && st.lastCompleted !== yest) st.streak = 0;
    }
    if (!Array.isArray(st.keys)) st.keys = [];
    if (st.keys.indexOf(id) < 0) st.keys.push(id);
    if (st.keys.length >= 10 && st.lastCompleted !== today) {
      st.streak = st.lastCompleted === yest ? (Number(st.streak) || 0) + 1 : 1;
      st.lastCompleted = today;
      saveJSON(LS_STREAK, st);
      toast(t('dailyStreakToast', { n: st.streak }));
      return;
    }
    saveJSON(LS_STREAK, st);
  }

  function getMistakes() {
    var arr = loadJSON(LS_MISTAKES, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveMistake(lv, item, pickedIdx) {
    var arr = getMistakes();
    var exists = arr.some(function (m) { return m.q === item.q; });
    if (!exists) {
      arr.unshift({
        lv: lv,
        q: item.q,
        o: item.o,
        a: item.a,
        e: item.e || '',
        e_en: item.e_en || '',
        picked: pickedIdx,
        ts: Date.now()
      });
      saveJSON(LS_MISTAKES, arr.slice(0, 200));
    }
  }

  var LEVEL_MINS = { N1: 170, N2: 155, N3: 140, N4: 115, N5: 90 };
  function localExamClock(now, lv) {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var off = now.getTimezoneOffset();
    var isMorning = (lv === 'N1' || lv === 'N2');
    if (/^Asia\/Tokyo$/i.test(tz)) return isMorning ? { h: 9, m: 10 } : { h: 15, m: 10 };
    if (/^Asia\/Seoul$/i.test(tz)) return isMorning ? { h: 10, m: 0 } : { h: 14, m: 0 };
    if (/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Macau)$/i.test(tz) || off === -480) {
      return isMorning ? { h: 9, m: 15 } : { h: 15, m: 0 };
    }
    if (/^America\//i.test(tz)) return { h: 13, m: 0 };
    return isMorning ? { h: 9, m: 10 } : { h: 15, m: 10 };
  }

  function firstSunday(year, monthIndex, clock) {
    var d = new Date(year, monthIndex, 1, clock.h, clock.m, 0, 0);
    return new Date(year, monthIndex, 1 + ((7 - d.getDay()) % 7), clock.h, clock.m, 0, 0);
  }

  function nextJlptExam() {
    var level = state.targetLevel || 'N2';
    var now = new Date(), y = now.getFullYear(), clk = localExamClock(now, level);
    var candidates = [
      { year: y, month: 7, date: firstSunday(y, 6, clk) },
      { year: y, month: 12, date: firstSunday(y, 11, clk) },
      { year: y + 1, month: 7, date: firstSunday(y + 1, 6, clk) }
    ];
    var examMs = (LEVEL_MINS[level] || 155) * 60000;
    var next = candidates.find(function (c) { return c.date.getTime() + examMs > now.getTime(); }) || candidates[2];
    var startToday = new Date(y, now.getMonth(), now.getDate()).getTime();
    var startExam = new Date(next.date.getFullYear(), next.date.getMonth(), next.date.getDate()).getTime();
    var ms = Math.max(0, next.date.getTime() - now.getTime());
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return {
      level: level,
      label: next.year + '.' + pad(next.month),
      dateStr: next.year + '-' + pad(next.date.getMonth() + 1) + '-' + pad(next.date.getDate()) + ' ' + pad(clk.h) + ':' + pad(clk.m),
      isToday: startExam === startToday && ms === 0,
      days: Math.floor(ms / 86400000),
      hms: pad(Math.floor((ms % 86400000) / 3600000)) + ':' + pad(Math.floor((ms % 3600000) / 60000)) + ':' + pad(Math.floor((ms % 60000) / 1000))
    };
  }

  function pickDailyQuestions(lv, randomMode) {
    var arr = (BANK[lv] || BANK.N2 || []).slice();
    var seedStr = localDayKey(new Date()) + ':' + lv;
    var seed = 0;
    for (var i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    function nextRand() {
      if (randomMode) return Math.random();
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (var j = arr.length - 1; j > 0; j--) {
      var k = Math.floor(nextRand() * (j + 1));
      var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
    }
    return arr.slice(0, 10);
  }

  function openQuizDialog(opts) {
    var qs = opts.questions || [];
    if (!qs.length) { toast(t('dailyErr')); return; }
    var old = document.querySelector('.jcode-dialog');
    if (old) old.remove();
    var dlg = document.createElement('dialog');
    dlg.className = 'jcode-dialog';
    var qi = 0, picks = {};

    function paint() {
      var ds = dailySummary();
      var rightN = Object.keys(picks).filter(function (idx) { return picks[idx] === qs[idx].a; }).length;
      if (qi >= qs.length) {
        dlg.innerHTML =
          '<div class="daily-head"><span class="lv" data-level="' + esc(opts.level) + '">' + esc(opts.level) + '</span><b>' + esc(opts.title) + '</b>' +
          '<span class="library-daily-streak">🔥 ' + ds.streak + '</span>' +
          '<button type="button" class="daily-x" data-dact="close" aria-label="' + esc(t('close')) + '">×</button></div>' +
          '<div class="daily-summary">' +
          '<div class="daily-score mono">' + rightN + ' / ' + qs.length + '</div>' +
          '<p class="muted">' + esc(opts.isDaily && ds.done ? t('doneMsg') : t('setMsg')) + '</p>' +
          '<div class="daily-foot" style="justify-content:center">' +
          (opts.allowReroll ? '<button type="button" class="pill ghost" data-dact="reroll">' + esc(t('reroll')) + '</button>' : '') +
          '<button type="button" class="pill" data-dact="close">' + esc(t('backHome')) + '</button>' +
          '</div></div>';
        return;
      }
      var cur = qs[qi];
      var chosen = Object.prototype.hasOwnProperty.call(picks, qi) ? picks[qi] : null;
      dlg.innerHTML =
        '<div class="daily-head"><span class="lv" data-level="' + esc(cur.lv || opts.level) + '">' + esc(cur.lv || opts.level) + '</span><b>' + esc(opts.title) + '</b>' +
        '<span class="mono muted">' + (qi + 1) + ' / ' + qs.length + '</span>' +
        '<button type="button" class="daily-x" data-dact="close" aria-label="' + esc(t('close')) + '">×</button></div>' +
        '<p class="daily-q">' + esc(cur.q) + '</p>' +
        '<div class="daily-opts">' + cur.o.map(function (opt, idx) {
          var cls = 'daily-opt';
          if (chosen !== null) {
            if (idx === cur.a) cls += ' ok';
            else if (idx === chosen) cls += ' bad';
          }
          return '<button type="button" class="' + cls + '" data-dact="pick" data-i="' + idx + '"' + (chosen !== null ? ' disabled' : '') + '>' +
            '<span class="mono">' + (idx + 1) + '.</span> ' + esc(opt) + '</button>';
        }).join('') + '</div>' +
        (chosen !== null ? '<div class="daily-exp"><b>' + esc(chosen === cur.a ? t('correct') : t('wrong')) + '</b> · ' + esc(t('explainUpsell')) + '<a href="' + CLOUD_URL + '" target="_blank" rel="noopener">jlpt.toolyoyo.com</a></div>' : '') +
        '<div class="daily-foot">' +
        (opts.allowReroll ? '<button type="button" class="pill ghost small" data-dact="reroll">' + esc(t('reroll')) + '</button>' : '<span></span>') +
        (chosen !== null ? '<button type="button" class="pill small" data-dact="next">' + esc(qi + 1 < qs.length ? t('next') : t('finish')) + '</button>' : '') +
        '</div>';
    }

    dlg.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-dact]');
      if (!b) return;
      var a = b.getAttribute('data-dact');
      if (a === 'close') { dlg.close(); return; }
      if (a === 'reroll') {
        dlg.close();
        openQuizDialog({
          level: opts.level,
          title: opts.title,
          questions: pickDailyQuestions(opts.level, true),
          isDaily: true,
          allowReroll: true
        });
        return;
      }
      if (a === 'pick') {
        if (Object.prototype.hasOwnProperty.call(picks, qi)) return;
        var picked = Number(b.getAttribute('data-i'));
        picks[qi] = picked;
        var cur = qs[qi];
        if (picked !== cur.a) saveMistake(cur.lv || opts.level, cur, picked);
        if (opts.isDaily) recordDailyAnswer(opts.level + ':' + cur.q.slice(0, 24));
        paint();
        return;
      }
      if (a === 'next') { qi++; paint(); return; }
    });
    dlg.addEventListener('close', function () { dlg.remove(); renderAll(); });
    document.body.appendChild(dlg);
    paint();
    dlg.showModal();
  }

  function openExamModal(exam) {
    var old = document.querySelector('.jcode-dialog');
    if (old) old.remove();
    var dlg = document.createElement('dialog');
    dlg.className = 'jcode-dialog';
    dlg.innerHTML =
      '<div class="daily-head"><span class="lv" data-level="' + esc(exam.level) + '">' + esc(exam.level) + '</span>' +
      '<b>' + esc(exam.id) + '</b>' +
      '<button type="button" class="daily-x" data-act="close">×</button></div>' +
      '<h3 style="margin:0 0 10px">' + esc(t('examModalTitle')) + '</h3>' +
      '<p class="muted" style="margin:0 0 14px">' + esc(t('examModalBody')) + '</p>' +
      '<div class="card" style="background:var(--canvas);margin-bottom:16px">' +
      '<div><b>' + esc(exam.id) + '</b> · ' + esc(exam.period) + '</div>' +
      '<div class="tiny muted" style="margin-top:4px">' + esc(exam.free.indexOf('Interactive') >= 0 ? t('freeMockBadge') : t('freeScanBadge')) + '</div>' +
      '</div>' +
      '<div class="daily-foot">' +
      '<button type="button" class="pill ghost small" data-act="close">' + esc(t('close')) + '</button>' +
      '<a class="pill small" href="' + esc(exam.url) + '" target="_blank" rel="noopener">' + esc(t('examModalBtn')) + '</a>' +
      '</div>';
    dlg.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-act="close"]')) dlg.close();
    });
    dlg.addEventListener('close', function () { dlg.remove(); });
    document.body.appendChild(dlg);
    dlg.showModal();
  }

  function renderTopbar() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('brandText').textContent = t('brandText');
    document.getElementById('cloudLink').textContent = t('cloudLink');
    document.getElementById('langBtn').textContent = state.lang === 'zh' ? 'EN' : '简中';
    var mCount = getMistakes().length;
    var nav = document.getElementById('topnav');
    nav.innerHTML =
      '<button type="button" class="' + (state.view === 'catalog' ? 'on' : '') + '" data-nav="catalog">' + esc(t('navCatalog')) + '</button>' +
      '<button type="button" class="' + (state.view === 'mistakes' ? 'on' : '') + '" data-nav="mistakes">' + esc(t('navMistakes')) + (mCount ? '<span class="badge-count">' + mCount + '</span>' : '') + '</button>' +
      '<button type="button" class="' + (state.view === 'custom' ? 'on' : '') + '" data-nav="custom">' + esc(t('navCustom')) + '</button>';
  }

  function renderCatalog() {
    var cd = nextJlptExam();
    var ds = dailySummary();
    var totalBank = Object.keys(BANK).reduce(function (acc, k) { return acc + (BANK[k] || []).length; }, 0);
    var totalOpenQs = Object.keys(OPEN_EXAMS).reduce(function (acc, k) { return acc + (OPEN_EXAMS[k].questions || []).length; }, 0);
    var lvs = ['ALL', 'N5', 'N4', 'N3', 'N2', 'N1'];
    var eras = [['ALL', t('allEras')], ['2020', '2020s'], ['2010', '2010s']];
    var qLower = state.q.trim().toLowerCase();

    var filtered = EXAMS.filter(function (e) {
      if (state.onlyOpen && !OPEN_EXAMS[e.id]) return false;
      if (state.level !== 'ALL' && e.level !== state.level) return false;
      if (state.era === '2020' && e.id.indexOf('-202') < 0) return false;
      if (state.era === '2010' && e.id.indexOf('-201') < 0) return false;
      if (qLower && (e.id + ' ' + e.period + ' ' + e.level).toLowerCase().indexOf(qLower) < 0) return false;
      return true;
    });
    filtered.sort(function (a, b) {
      var ao = OPEN_EXAMS[a.id] ? 0 : 1;
      var bo = OPEN_EXAMS[b.id] ? 0 : 1;
      return ao - bo;
    });

    var h = '';
    h += '<div class="jlpt-countdown-banner">' +
      '<div class="jlpt-cd-left">' +
      '<span class="jlpt-cd-kicker">' + esc(t('cdKicker')) + '</span>' +
      '<select class="jlpt-cd-select" id="cdLevelSelect" aria-label="JLPT Level">' +
      ['N5', 'N4', 'N3', 'N2', 'N1'].map(function (l) {
        return '<option value="' + l + '"' + (state.targetLevel === l ? ' selected' : '') + '>' + l + '</option>';
      }).join('') +
      '</select>' +
      '<span class="mono muted tiny">' + esc(cd.label + ' · ' + cd.dateStr) + '</span>' +
      '</div>' +
      '<div class="jlpt-cd-right">' +
      '<b class="jlpt-cd-num mono" id="cdDays">' + (cd.isToday ? 'TODAY' : cd.days) + '</b>' +
      '<span>' + esc(cd.isToday ? t('cdToday') : t('cdDayUnit')) + '</span>' +
      (cd.isToday ? '' : '<b class="jlpt-cd-hms mono" id="cdHms">' + cd.hms + '</b>') +
      '</div></div>';

    h += '<section class="library-cover"><div class="library-copy">' +
      '<h1>' + t('heroTitle') + '</h1>' +
      '<p class="sub">' + esc(t('heroSub')) + '</p>' +
      '<div class="library-actions">' +
      '<button type="button" class="pill" data-act="openDaily">' + esc(t('heroCtaDaily')) + '</button>' +
      '<a class="pill ghost" href="#examFilters">' + esc(t('heroCtaCatalog')) + '</a>' +
      '</div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + (totalBank + totalOpenQs) + '</b><span>' + esc(t('statFree')) + '</span></div>' +
      '<div class="stat"><b>' + EXAMS.length + '</b><span>' + esc(t('statExams')) + '</span></div>' +
      '</div></div>' +
      '<div class="library-side">' +
      '<div class="library-levels">' +
      ['N5', 'N4', 'N3', 'N2', 'N1'].map(function (l) {
        return '<button type="button" data-act="pickTile" data-v="' + l + '">' + l + '<span aria-hidden="true">↘</span></button>';
      }).join('') +
      '</div>' +
      '<div class="library-daily-card">' +
      '<div class="library-daily-title"><b>' + esc(t('dailyTitle')) + '</b><span class="mono"> · ' + esc(state.targetLevel) + ' </span><span>' + esc(t('dailySub')) + '</span></div>' +
      '<div class="library-daily-right">' +
      '<span class="library-daily-streak">🔥 <b>' + ds.streak + '</b></span>' +
      '<button type="button" class="pill small' + (ds.done ? ' done' : '') + '" data-act="openDaily">' + esc(ds.done ? t('dailyDone') : t('dailyStart')) + '</button>' +
      '</div></div></div></section>';

    h += '<div class="card filters" id="examFilters">' +
      lvs.map(function (l) {
        return '<button type="button" class="chip ' + (state.level === l ? 'on' : '') + '" data-f="level" data-v="' + l + '">' + esc(l === 'ALL' ? t('allLevels') : l) + '</button>';
      }).join('') +
      '<span class="divider-v"></span>' +
      eras.map(function (x) {
        return '<button type="button" class="chip ' + (state.era === x[0] ? 'on' : '') + '" data-f="era" data-v="' + x[0] + '">' + esc(x[1]) + '</button>';
      }).join('') +
      '<span class="divider-v"></span>' +
      '<button type="button" class="chip ' + (state.onlyOpen ? 'on' : '') + '" data-act="toggleOnlyOpen">' + esc(t('onlyOpen')) + '</button>' +
      '<input class="search" id="searchBox" placeholder="' + esc(t('searchPh')) + '" value="' + esc(state.q) + '">' +
      '</div>';

    h += '<p class="muted tiny" style="margin:0 0 12px 4px">' + esc(t('catalogNote', { n: filtered.length })) + '</p>';
    h += '<div class="grid">' + filtered.map(function (e) {
      var isOpen = !!OPEN_EXAMS[e.id];
      var isMock = e.free.indexOf('Interactive') >= 0;
      var badgeCls = isOpen ? 'free-mock' : (isMock ? 'free-mock' : '');
      var badgeText = isOpen ? t('openOfflineBadge') : (isMock ? t('freeMockBadge') : t('freeScanBadge'));
      return '<button type="button" class="card exam" data-exam="' + esc(e.id) + '">' +
        '<div class="exam-top"><span class="lv" data-level="' + esc(e.level) + '">' + esc(e.level) + '</span><b>' + esc(e.id) + '</b></div>' +
        '<div class="muted tiny">' + esc(e.period) + '</div>' +
        '<div><span class="tag ' + badgeCls + '">' + esc(badgeText) + '</span></div>' +
        '</button>';
    }).join('') + '</div>';

    document.getElementById('main').innerHTML = h;
    startCountdown();
  }

  function renderMistakes() {
    var list = getMistakes();
    var h = '<div class="section-head"><div><h2>' + esc(t('mistakesTitle')) + '</h2><p class="muted tiny" style="margin:4px 0 0">' + esc(t('mistakesSub')) + '</p></div>' +
      (list.length ? '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button type="button" class="pill small" data-mact="retryAll">' + esc(t('retryMistakes')) + ' (' + list.length + ')</button>' +
        '<button type="button" class="pill ghost small" data-mact="clearAll">' + esc(t('clearAll')) + '</button>' +
      '</div>' : '') +
      '</div>';
    if (!list.length) {
      h += '<div class="card muted">' + esc(t('mistakesEmpty')) + '</div>';
    } else {
      h += '<div class="mistake-list">' + list.map(function (m, idx) {
        return '<div class="mistake-item">' +
          '<div style="flex:1;min-width:0">' +
          '<div style="margin-bottom:6px"><span class="lv" data-level="' + esc(m.lv || 'N2') + '">' + esc(m.lv || 'N2') + '</span></div>' +
          '<div style="font-weight:600;margin-bottom:4px">' + esc(m.q) + '</div>' +
          '<div class="tiny muted">✓ ' + esc(m.o[m.a] || '') + '</div>' +
          '</div>' +
          '<button type="button" class="pill ghost small" data-mact="del" data-i="' + idx + '">' + esc(t('removeOne')) + '</button>' +
          '</div>';
      }).join('') + '</div>';
    }
    document.getElementById('main').innerHTML = h;
  }

  function buildAiPrompt() {
    var lv = state.aiLevel || 'N3';
    var cnt = state.aiCount || 10;
    var focusMapZh = { all: '词汇、汉字与语法综合', vocab: '文字词汇与汉字读音', grammar: '高频语法接续与辨析' };
    var focusMapEn = { all: 'vocabulary, kanji, and grammar', vocab: 'kanji reading & vocabulary', grammar: 'grammar patterns' };
    if (state.lang === 'zh') {
      return '请为我生成 ' + cnt + ' 道 JLPT ' + lv + ' 的' + (focusMapZh[state.aiFocus] || focusMapZh.all) + '选择题。\n' +
        '要求：只输出纯 JSON 数组，不要额外解释。每题格式为：\n' +
        '{"q":"题干（含括号）","o":["选项1","选项2","选项3","选项4"],"a":0}\n' +
        '其中 a 为正确答案下标（0 到 3）。';
    }
    return 'Generate ' + cnt + ' multiple-choice JLPT ' + lv + ' questions focusing on ' + (focusMapEn[state.aiFocus] || focusMapEn.all) + '.\n' +
      'Output ONLY a valid JSON array with no extra text. Format each item as:\n' +
      '{"q":"question text","o":["opt1","opt2","opt3","opt4"],"a":0}\n' +
      'where a is the 0-based index (0 to 3) of the correct option.';
  }

  function extractQuizArray(raw) {
    var txt = String(raw || '').trim();
    txt = txt.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    var start = txt.indexOf('[');
    var end = txt.lastIndexOf(']');
    if (start >= 0 && end > start) txt = txt.slice(start, end + 1);
    var parsed = JSON.parse(txt);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(function (x) {
      return x && x.q && Array.isArray(x.o) && x.o.length >= 2 && typeof x.a === 'number';
    });
  }

  function renderCustom() {
    var saved = loadJSON(LS_CUSTOM, null);
    var promptText = buildAiPrompt();
    var focusOpts = [
      ['all', t('aiFocusAll')],
      ['vocab', t('aiFocusVocab')],
      ['grammar', t('aiFocusGrammar')]
    ];

    var h = '<div class="section-head"><div><h2>' + esc(t('customTitle')) + '</h2><p class="muted tiny" style="margin:4px 0 0">' + esc(t('customSub')) + '</p></div></div>' +
      '<div class="ai-steps">' +
      '<div class="ai-step">' +
      '<div class="ai-step-head"><span class="ai-num">1</span><b>' + esc(t('aiStep1')) + '</b></div>' +
      '<div class="ai-controls">' +
      ['N5', 'N4', 'N3', 'N2', 'N1'].map(function (l) {
        return '<button type="button" class="chip ' + (state.aiLevel === l ? 'on' : '') + '" data-cact="aiLv" data-v="' + l + '">' + l + '</button>';
      }).join('') +
      '<span class="divider-v"></span>' +
      focusOpts.map(function (f) {
        return '<button type="button" class="chip ' + (state.aiFocus === f[0] ? 'on' : '') + '" data-cact="aiFocus" data-v="' + f[0] + '">' + esc(f[1]) + '</button>';
      }).join('') +
      '<span class="divider-v"></span>' +
      [5, 10, 15].map(function (n) {
        return '<button type="button" class="chip ' + (state.aiCount === n ? 'on' : '') + '" data-cact="aiCnt" data-v="' + n + '">' + n + 'Q</button>';
      }).join('') +
      '<button type="button" class="pill small" data-cact="copyPrompt">' + esc(t('aiCopyPrompt')) + '</button>' +
      '</div>' +
      '<div class="ai-prompt-preview">' + esc(promptText) + '</div>' +
      '</div>' +
      '<div class="ai-step">' +
      '<div class="ai-step-head"><span class="ai-num">2</span><b>' + esc(t('aiStep2')) + '</b></div>' +
      '<div class="custom-toolbar">' +
      '<button type="button" class="pill small" data-cact="run">' + esc(t('startCustom')) + '</button>' +
      '<button type="button" class="pill ghost small" data-cact="sample">' + esc(t('loadSample')) + '</button>' +
      '<label class="pill ghost small" style="cursor:pointer">' + esc(t('uploadFile')) + '<input type="file" accept=".json,application/json" id="customFile" hidden></label>' +
      '</div>' +
      '<textarea class="custom-area" id="customJsonBox" placeholder="' + esc(t('aiPastePh')) + '">' +
      esc(saved ? JSON.stringify(saved, null, 2) : '') +
      '</textarea>' +
      '</div></div>';
    document.getElementById('main').innerHTML = h;
  }

  function renderFooter() {
    document.getElementById('foot').innerHTML =
      '<span>' + esc(t('footLeft')) + '</span>' +
      '<span>' + esc(t('footRight')) + '<a href="' + CLOUD_URL + '" target="_blank" rel="noopener">jlpt.toolyoyo.com</a></span>';
  }

  function startCountdown() {
    if (cdTimer) clearInterval(cdTimer);
    cdTimer = setInterval(function () {
      if (state.view !== 'catalog') { clearInterval(cdTimer); return; }
      var cd = nextJlptExam();
      var dEl = document.getElementById('cdDays');
      var hEl = document.getElementById('cdHms');
      if (dEl) dEl.textContent = cd.isToday ? 'TODAY' : String(cd.days);
      if (hEl && !cd.isToday) hEl.textContent = cd.hms;
    }, 1000);
  }

  function formatPrompt(prompt, ul) {
    var safe = esc(prompt || '');
    if (!ul) return safe;
    var uSafe = esc(ul);
    return safe.replace(uSafe, '<u>' + uSafe + '</u>');
  }

  function renderExam() {
    var ex = OPEN_EXAMS[state.activeExamId];
    if (!ex) { state.view = 'catalog'; renderCatalog(); return; }
    var secs = ex.sections || [];
    var secIdx = Math.min(state.examSec, Math.max(0, secs.length - 1));
    var start = 0;
    for (var i = 0; i < secIdx; i++) start += secs[i].count;
    var count = secs[secIdx] ? secs[secIdx].count : ex.questions.length;
    var slice = ex.questions.slice(start, start + count);
    var ansMap = state.examAnswers[ex.id] || {};

    var paperKeys = Object.keys(ex.papers || {});
    if (!ex.papers[state.examPaper] && paperKeys.length) state.examPaper = paperKeys[0];
    var imgs = ex.papers[state.examPaper] || [];
    var curPage = Math.max(1, Math.min(state.examPage, imgs.length || 1));
    var curImg = imgs[curPage - 1] || '';

    var h = '<div class="exam-view-head">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<button type="button" class="pill ghost small" data-eact="back">' + esc(t('backCatalog')) + '</button>' +
      '<span class="lv" data-level="' + esc(ex.level) + '">' + esc(ex.level) + '</span>' +
      '<h2 style="margin:0">' + esc(ex.id) + ' · ' + esc(ex.period) + '</h2>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="pill small" data-eact="grade">' + esc(t('gradeExam')) + '</button>' +
      '<button type="button" class="pill ghost small" data-eact="reset">' + esc(t('resetExam')) + '</button>' +
      '</div></div>';

    h += '<div class="exam-upsell">' +
      '<span class="tiny">' + esc(t('examUpsellBar')) + '</span>' +
      '<a class="pill ghost small" href="' + CLOUD_URL + '/exam/' + esc(ex.id) + '" target="_blank" rel="noopener">' + esc(t('openCloudExam')) + '</a>' +
      '</div>';

    if (state.examGraded) {
      var rightAll = 0;
      ex.questions.forEach(function (q, idx) {
        if (ansMap[idx] === q.a) rightAll++;
      });
      h += '<div class="score-hero">' +
        '<div><b>' + esc(t('examScoreLabel')) + ':</b> <span class="mono" style="font-size:1.35rem;color:var(--green)">' + rightAll + ' / ' + ex.questions.length + '</span></div>' +
        '<a class="pill small" href="' + CLOUD_URL + '/exam/' + esc(ex.id) + '" target="_blank" rel="noopener">' + esc(t('openCloudExam')) + '</a>' +
        '</div>';
    }

    h += '<div class="sec-tabs">' + secs.map(function (s, idx) {
      return '<button type="button" class="chip ' + (idx === secIdx ? 'on' : '') + '" data-eact="sec" data-i="' + idx + '">' +
        esc(s.title) + ' (' + s.count + ')</button>';
    }).join('') + '</div>';

    h += '<div class="exam-layout"><div class="exam-qs">';
    h += slice.map(function (q, localIdx) {
      var globalIdx = start + localIdx;
      var picked = Object.prototype.hasOwnProperty.call(ansMap, globalIdx) ? ansMap[globalIdx] : null;
      return '<div class="qcard"><div class="qcard-head">' +
        '<span class="qno mono">Q' + esc(q.n) + '</span>' +
        (q.page ? '<button type="button" class="chip" style="min-height:26px;padding:2px 9px;font-size:12px" data-eact="jumpPage" data-p="' + q.page + '">P.' + q.page + '</button>' : '') +
        '</div>' +
        (q.prompt ? '<p class="qprompt">' + formatPrompt(q.prompt, q.ul) + '</p>' : '<p class="qprompt muted tiny">' + esc(t('pageMissing')) + '</p>') +
        '<div class="qopts">' + (q.options || []).map(function (opt, oi) {
          var cls = 'qopt';
          if (state.examGraded) {
            if (oi === q.a) cls += ' ok';
            else if (picked === oi) cls += ' bad';
          } else if (picked === oi) {
            cls += ' sel';
          }
          return '<button type="button" class="' + cls + '" data-eact="pick" data-gi="' + globalIdx + '" data-oi="' + oi + '">' +
            '<span class="mono">' + (oi + 1) + '.</span> ' + esc(opt) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    h += '</div>';

    h += '<aside class="scan-panel"><div class="scan-toolbar">' +
      '<b>' + esc(t('scanLabel')) + '</b>' +
      '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
      (paperKeys.length > 1 ? paperKeys.map(function (pk) {
        return '<button type="button" class="chip ' + (pk === state.examPaper ? 'on' : '') + '" style="min-height:28px;padding:2px 9px" data-eact="paper" data-pk="' + esc(pk) + '">' + esc(pk) + '</button>';
      }).join('') : '') +
      '<button type="button" class="chip" style="min-height:28px;padding:2px 9px" data-eact="prevPage">' + esc(t('prevPage')) + '</button>' +
      '<span class="mono tiny">' + curPage + ' / ' + (imgs.length || 1) + '</span>' +
      '<button type="button" class="chip" style="min-height:28px;padding:2px 9px" data-eact="nextPage">' + esc(t('nextPage')) + '</button>' +
      '</div></div>' +
      (curImg ? '<img class="scan-img" src="' + esc(curImg) + '" alt="Exam page ' + curPage + '">' : '') +
      '</aside></div>';

    document.getElementById('main').innerHTML = h;
  }

  function renderAll() {
    renderTopbar();
    if (state.view === 'catalog') renderCatalog();
    else if (state.view === 'exam') renderExam();
    else if (state.view === 'mistakes') renderMistakes();
    else if (state.view === 'custom') renderCustom();
    renderFooter();
  }

  document.addEventListener('click', function (ev) {
    var nav = ev.target.closest('[data-nav]');
    if (nav) {
      state.view = nav.getAttribute('data-nav');
      renderAll();
      return;
    }
    var actEl = ev.target.closest('[data-act]');
    if (actEl) {
      var act = actEl.getAttribute('data-act');
      if (act === 'home') { state.view = 'catalog'; renderAll(); return; }
      if (act === 'toggleLang') {
        state.lang = state.lang === 'zh' ? 'en' : 'zh';
        try { localStorage.setItem(LS_LANG, state.lang); } catch (e) {}
        renderAll();
        return;
      }
      if (act === 'toggleOnlyOpen') {
        state.onlyOpen = !state.onlyOpen;
        renderAll();
        return;
      }
      if (act === 'openDaily') {
        openQuizDialog({
          level: state.targetLevel,
          title: t('dailyTitle'),
          questions: pickDailyQuestions(state.targetLevel, false),
          isDaily: true,
          allowReroll: true
        });
        return;
      }
      if (act === 'pickTile') {
        var lv = actEl.getAttribute('data-v');
        state.level = lv;
        state.targetLevel = lv;
        try { localStorage.setItem(LS_LEVEL, lv); } catch (e) {}
        renderAll();
        var el = document.getElementById('examFilters');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    var flt = ev.target.closest('[data-f]');
    if (flt) {
      state[flt.getAttribute('data-f')] = flt.getAttribute('data-v');
      renderAll();
      return;
    }
    var ex = ev.target.closest('[data-exam]');
    if (ex) {
      var id = ex.getAttribute('data-exam');
      if (OPEN_EXAMS[id]) {
        state.activeExamId = id;
        state.examSec = 0;
        state.examPaper = 'paper0';
        state.examPage = 1;
        state.examGraded = false;
        state.view = 'exam';
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var found = EXAMS.find(function (x) { return x.id === id; });
      if (found) openExamModal(found);
      return;
    }
    var eact = ev.target.closest('[data-eact]');
    if (eact) {
      var ea = eact.getAttribute('data-eact');
      var curEx = OPEN_EXAMS[state.activeExamId];
      if (ea === 'back') { state.view = 'catalog'; renderAll(); return; }
      if (!curEx) return;
      if (ea === 'sec') { state.examSec = Number(eact.getAttribute('data-i')); renderExam(); return; }
      if (ea === 'paper') { state.examPaper = eact.getAttribute('data-pk'); state.examPage = 1; renderExam(); return; }
      if (ea === 'prevPage') { state.examPage = Math.max(1, state.examPage - 1); renderExam(); return; }
      if (ea === 'nextPage') {
        var maxP = (curEx.papers[state.examPaper] || []).length || 1;
        state.examPage = Math.min(maxP, state.examPage + 1);
        renderExam();
        return;
      }
      if (ea === 'jumpPage') {
        state.examPage = Number(eact.getAttribute('data-p')) || 1;
        renderExam();
        return;
      }
      if (ea === 'pick') {
        if (state.examGraded) return;
        var gi = Number(eact.getAttribute('data-gi'));
        var oi = Number(eact.getAttribute('data-oi'));
        if (!state.examAnswers[curEx.id]) state.examAnswers[curEx.id] = {};
        state.examAnswers[curEx.id][gi] = oi;
        renderExam();
        return;
      }
      if (ea === 'grade') {
        state.examGraded = true;
        var ansMap = state.examAnswers[curEx.id] || {};
        curEx.questions.forEach(function (q, idx) {
          if (Object.prototype.hasOwnProperty.call(ansMap, idx) && ansMap[idx] !== q.a && q.prompt) {
            saveMistake(curEx.level, { q: q.prompt, o: q.options, a: q.a }, ansMap[idx]);
          }
        });
        renderAll();
        return;
      }
      if (ea === 'reset') {
        state.examAnswers[curEx.id] = {};
        state.examGraded = false;
        renderExam();
        return;
      }
    }
    var mact = ev.target.closest('[data-mact]');
    if (mact) {
      var ma = mact.getAttribute('data-mact');
      var arr = getMistakes();
      if (ma === 'del') {
        arr.splice(Number(mact.getAttribute('data-i')), 1);
        saveJSON(LS_MISTAKES, arr);
        renderAll();
      } else if (ma === 'clearAll') {
        saveJSON(LS_MISTAKES, []);
        renderAll();
      } else if (ma === 'retryAll') {
        openQuizDialog({
          level: state.targetLevel,
          title: t('navMistakes'),
          questions: arr.slice(0, 20),
          isDaily: false,
          allowReroll: false
        });
      }
      return;
    }
    var cact = ev.target.closest('[data-cact]');
    if (cact) {
      var ca = cact.getAttribute('data-cact');
      var box = document.getElementById('customJsonBox');
      if (ca === 'aiLv') { state.aiLevel = cact.getAttribute('data-v'); renderCustom(); return; }
      if (ca === 'aiFocus') { state.aiFocus = cact.getAttribute('data-v'); renderCustom(); return; }
      if (ca === 'aiCnt') { state.aiCount = Number(cact.getAttribute('data-v')); renderCustom(); return; }
      if (ca === 'copyPrompt') {
        var pt = buildAiPrompt();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pt).then(function () { toast(t('aiCopiedToast')); });
        } else {
          toast(t('aiCopiedToast'));
        }
        return;
      }
      if (ca === 'sample' && box) {
        box.value = JSON.stringify([
          { q: 'きょうは とても （　）ですね。', o: ['あつい', 'あつく', 'あつくて', 'あつかった'], a: 0 },
          { q: '日本語の 勉強は （　）ですが、楽しいです。', o: ['たいへん', 'たいへんな', 'たいへんに', 'たいへんで'], a: 0 }
        ], null, 2);
      } else if (ca === 'run' && box) {
        try {
          var list = extractQuizArray(box.value);
          if (!list.length) throw new Error('empty');
          saveJSON(LS_CUSTOM, list);
          toast(t('customSavedToast', { n: list.length }));
          openQuizDialog({ level: state.aiLevel || 'AI', title: t('navCustom'), questions: list, isDaily: false, allowReroll: false });
        } catch (err) {
          toast(t('customErrToast'));
        }
      }
    }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'cdLevelSelect') {
      state.targetLevel = ev.target.value;
      try { localStorage.setItem(LS_LEVEL, state.targetLevel); } catch (e) {}
      renderAll();
    }
    if (ev.target && ev.target.id === 'customFile') {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var box = document.getElementById('customJsonBox');
        if (box) box.value = String(reader.result || '');
      };
      reader.readAsText(file, 'utf-8');
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'searchBox') {
      state.q = ev.target.value;
      var pos = ev.target.selectionStart;
      renderCatalog();
      var box = document.getElementById('searchBox');
      if (box) { box.focus(); box.setSelectionRange(pos, pos); }
    }
  });

  renderAll();
})();
