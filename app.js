(function () {
  var BANK = window.JCODE_DAILY_BANK || {};
  var EXAMS = window.JCODE_EXAMS_CATALOG || [];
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
      navCustom: '自定义导入',
      cdKicker: 'JLPT 考试倒计时',
      cdToday: 'JLPT 考试日',
      cdDayUnit: '天',
      heroTitle: '把日语真题，<br>一道道做懂。',
      heroSub: 'GitHub 开源离线免费版：包含 250 道原创 N5–N1 练习题、每日 10 题打卡、本地错题重练与自定义 JSON 导题。逐题解析、117 套历年真题与原声听力请前往官方云端版。',
      heroCtaDaily: '开始今日 10 题',
      heroCtaCatalog: '浏览 117 套真题目录 ↓',
      statFree: '道开源原创题（N5–N1）',
      statExams: '套官方历年真题索引',
      dailyTitle: '今日 10 题',
      dailySub: '每日热身',
      dailyStart: '开始打卡 ›',
      dailyDone: '今日已打卡 ✓',
      allLevels: '全部级别',
      allEras: '全部年代',
      searchPh: '搜索年份、级别、卷号…',
      catalogNote: '共 {n} 套官方历年真题（2010–2026）· 原卷图片、原声听力与自动判分托管于 jlpt.toolyoyo.com',
      freeMockBadge: '🆓 免费交互模考',
      freeScanBadge: '📄 免费原卷 + 听力',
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
      customTitle: '自定义 JSON 模拟题导入',
      customSub: '支持老师或学习者导入自己的 JSON 题库（纯本地运行，不上传服务器）。',
      loadSample: '填入示例题目',
      uploadFile: '选择 JSON 文件',
      startCustom: '开始练习导入题库',
      customSavedToast: '题库已导入，共 {n} 题',
      customErrToast: 'JSON 格式有误，请检查是否为题目数组或包含 N5–N1 对象',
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
      navCustom: 'Custom JSON',
      cdKicker: 'JLPT Exam Countdown',
      cdToday: 'JLPT Exam Day',
      cdDayUnit: 'days',
      heroTitle: 'Master JLPT<br>One Question at a Time.',
      heroSub: 'Open-source offline edition: 250 original N5–N1 practice questions, Daily 10 streak, local mistake review, and custom JSON quiz import. Visit the cloud edition for detailed explanations, 117 past papers & audio.',
      heroCtaDaily: 'Start Daily 10',
      heroCtaCatalog: 'Browse 117 Past Papers ↓',
      statFree: 'Open-Source Practice Qs',
      statExams: 'Official Past Papers Index',
      dailyTitle: 'Daily 10',
      dailySub: 'Daily Warm-up',
      dailyStart: 'Start ›',
      dailyDone: 'Done Today ✓',
      allLevels: 'All Levels',
      allEras: 'All Years',
      searchPh: 'Search year, level, exam ID…',
      catalogNote: '{n} official past papers (2010–2026) · Original scans, listening audio & auto-grading hosted on jlpt.toolyoyo.com',
      freeMockBadge: '🆓 Free Interactive Mock',
      freeScanBadge: '📄 Free Scans + Audio',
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
      customTitle: 'Custom JSON Quiz Importer',
      customSub: 'Paste or upload your own JSON quiz to practice offline in the same interface (stays 100% local).',
      loadSample: 'Load Sample JSON',
      uploadFile: 'Upload .json File',
      startCustom: 'Start Custom Quiz',
      customSavedToast: 'Loaded {n} custom questions',
      customErrToast: 'Invalid JSON format. Expected an array of {q, o, a, e?} items.',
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
    q: '',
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
    var lvs = ['ALL', 'N5', 'N4', 'N3', 'N2', 'N1'];
    var eras = [['ALL', t('allEras')], ['2020', '2020s'], ['2010', '2010s']];
    var qLower = state.q.trim().toLowerCase();

    var filtered = EXAMS.filter(function (e) {
      if (state.level !== 'ALL' && e.level !== state.level) return false;
      if (state.era === '2020' && e.id.indexOf('-202') < 0) return false;
      if (state.era === '2010' && e.id.indexOf('-201') < 0) return false;
      if (qLower && (e.id + ' ' + e.period + ' ' + e.level).toLowerCase().indexOf(qLower) < 0) return false;
      return true;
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
      '<div class="stat"><b>' + totalBank + '</b><span>' + esc(t('statFree')) + '</span></div>' +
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
      '<input class="search" id="searchBox" placeholder="' + esc(t('searchPh')) + '" value="' + esc(state.q) + '">' +
      '</div>';

    h += '<p class="muted tiny" style="margin:0 0 12px 4px">' + esc(t('catalogNote', { n: filtered.length })) + '</p>';
    h += '<div class="grid">' + filtered.map(function (e) {
      var isMock = e.free.indexOf('Interactive') >= 0;
      return '<button type="button" class="card exam" data-exam="' + esc(e.id) + '">' +
        '<div class="exam-top"><span class="lv" data-level="' + esc(e.level) + '">' + esc(e.level) + '</span><b>' + esc(e.id) + '</b></div>' +
        '<div class="muted tiny">' + esc(e.period) + '</div>' +
        '<div><span class="tag ' + (isMock ? 'free-mock' : '') + '">' + esc(isMock ? t('freeMockBadge') : t('freeScanBadge')) + '</span></div>' +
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

  function renderCustom() {
    var saved = loadJSON(LS_CUSTOM, null);
    var sampleText = JSON.stringify([
      { q: 'きょうは とても （　）ですね。', o: ['あつい', 'あつく', 'あつくて', 'あつかった'], a: 0 },
      { q: '日本語の 勉強は （　）ですが、楽しいです。', o: ['たいへん', 'たいへんな', 'たいへんに', 'たいへんで'], a: 0 }
    ], null, 2);

    var h = '<div class="section-head"><div><h2>' + esc(t('customTitle')) + '</h2><p class="muted tiny" style="margin:4px 0 0">' + esc(t('customSub')) + '</p></div></div>' +
      '<div class="card">' +
      '<div class="custom-toolbar">' +
      '<button type="button" class="pill ghost small" data-cact="sample">' + esc(t('loadSample')) + '</button>' +
      '<label class="pill ghost small" style="cursor:pointer">' + esc(t('uploadFile')) + '<input type="file" accept=".json,application/json" id="customFile" hidden></label>' +
      '<button type="button" class="pill small" data-cact="run">' + esc(t('startCustom')) + '</button>' +
      '</div>' +
      '<textarea class="custom-area" id="customJsonBox" placeholder=\'[{"q":"...","o":["a","b","c","d"],"a":0}]\'>' +
      esc(saved ? JSON.stringify(saved, null, 2) : sampleText) +
      '</textarea>' +
      '</div>';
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

  function renderAll() {
    renderTopbar();
    if (state.view === 'catalog') renderCatalog();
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
      var found = EXAMS.find(function (x) { return x.id === id; });
      if (found) openExamModal(found);
      return;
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
      if (ca === 'sample' && box) {
        box.value = JSON.stringify([
          { q: 'きょうは とても （　）ですね。', o: ['あつい', 'あつく', 'あつくて', 'あつかった'], a: 0 },
          { q: '日本語の 勉強は （　）ですが、楽しいです。', o: ['たいへん', 'たいへんな', 'たいへんに', 'たいへんで'], a: 0 }
        ], null, 2);
      } else if (ca === 'run' && box) {
        try {
          var parsed = JSON.parse(box.value);
          var list = Array.isArray(parsed) ? parsed : [];
          list = list.filter(function (x) { return x && x.q && Array.isArray(x.o) && x.o.length >= 2 && typeof x.a === 'number'; });
          if (!list.length) throw new Error('empty');
          saveJSON(LS_CUSTOM, list);
          toast(t('customSavedToast', { n: list.length }));
          openQuizDialog({ level: 'CUSTOM', title: t('navCustom'), questions: list, isDaily: false, allowReroll: false });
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
