/* 30 يوم — الحالة واليوم والخطة */
(function () {
  var D = window.PLAN;
  var lessons = D.lessons, days = D.days, up = D.up, TL = D.timeline;
  var byId = {}, dayOf = {}, upById = {}, thumb = {};
  lessons.forEach(function (l) { byId[l.id] = l; thumb[l.id] = l.url.split('/').pop(); });
  up.lessons.forEach(function (l) { upById[l.id] = l; thumb[l.id] = l.url.split('/').pop(); });
  days.forEach(function (d) { d.lessons.forEach(function (id) { dayOf[id] = d.n; }); });

  var KEY = 'n8n30.v2';
  var S = load();
  function load() {
    var base = { done: {}, up: {}, day: {}, notes: {}, dnotes: {}, work: {}, checks: {}, projects: [] };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('n8n30.v1') || '{}');
      for (var k in base) if (raw[k] && typeof raw[k] === 'object') base[k] = raw[k];
    } catch (e) {}
    return base;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var LATIN = /[A-Za-z][A-Za-z0-9 .&/+_#\-]*[A-Za-z0-9)]|[A-Za-z]|[0-9]+(?:[.,:][0-9]+)*/g;
  var AR = /[\u0600-\u06FF]/;
  function mix(text) {
    var raw = String(text == null ? '' : text);
    if (!AR.test(raw)) return '<span class="ltr" dir="ltr">' + esc(raw) + '</span>';
    var t = raw.replace(/:\s*(?=[A-Za-z])/g, ': ');
    var out = t.replace(LATIN, function (m) { return '\u0001' + m.replace(/\s+$/, '') + '\u0002'; });
    return esc(out).replace(/\u0001/g, '<bdi>').replace(/\u0002/g, '</bdi>');
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function t12(min) {
    min = Math.round(min);
    var h24 = Math.floor(min / 60) % 24, m = min % 60, sfx = h24 < 12 ? 'ص' : 'م', h = h24 % 12;
    if (h === 0) h = 12;
    return h + ':' + pad(m) + ' ' + sfx;
  }
  function win(a, b) { return t12(a) + ' – ' + t12(b); }
  function winSpan(a, b) { return '<span class="tm" dir="rtl">من ' + t12(a) + ' لـ ' + t12(b) + '</span>'; }
  function fmtDur(m) {
    m = Math.round(m);
    if (m <= 2) return m + ' دقيقة';
    if (m <= 10) return m + ' دقايق';
    if (m < 15) return m + ' دقيقة';
    if (m === 15) return 'ربع ساعة';
    if (m < 30) return m + ' دقيقة';
    if (m === 30) return 'نص ساعة';
    if (m < 45) return m + ' دقيقة';
    if (m === 45) return 'تلات أرباع الساعة';
    if (m < 60) return m + ' دقيقة';
    if (m === 60) return 'ساعة';
    if (m === 75) return 'ساعة وربع';
    if (m === 90) return 'ساعة ونص';
    var h = Math.floor(m / 60), r = m % 60;
    var hs = h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات';
    if (!r) return hs;
    return hs + ' و' + (r === 1 ? 'دقيقة' : r === 2 ? 'دقيقتين' : r <= 10 ? r + ' دقايق' : r + ' دقيقة');
  }
  function vids(n) {
    if (n === 1) return 'فيديو واحد';
    if (n === 2) return 'فيديوين';
    if (n <= 10) return n + ' فيديوهات';
    return n + ' فيديو';
  }
  function badge(l) { return (l.pl === '1' ? 'ش' : 'ك') + l.n; }
  function todayISO() { try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function shift(iso, d) { var x = new Date(iso + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + d); return x.toISOString().slice(0, 10); }
  function diff(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); }
  function nowMin() {
    try { var p = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' }).split(':'); return (+p[0]) * 60 + (+p[1]); }
    catch (e) { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  }
  function streak() {
    var set = {}, n = 0, cur = todayISO();
    for (var id in S.done) set[S.done[id]] = 1;
    if (!set[cur]) { cur = shift(cur, -1); if (!set[cur]) return 0; }
    while (set[cur]) { n++; cur = shift(cur, -1); }
    return n;
  }
  function finishedDays() { return days.filter(function (d) { return S.day[d.n]; }).length; }
  function doneCount() { return Object.keys(S.done).length; }
  function currentDay() { for (var i = 0; i < days.length; i++) if (!S.day[days[i].n]) return days[i]; return days[days.length - 1]; }

  function toggleLesson(id) { if (S.done[id]) delete S.done[id]; else S.done[id] = todayISO(); save(); }
  function toggleUp(id) { if (S.up[id]) delete S.up[id]; else S.up[id] = todayISO(); save(); }
  function upDone() { return up.lessons.filter(function (l) { return S.up[l.id]; }).length; }
  function upNext() { for (var i = 0; i < up.lessons.length; i++) if (!S.up[up.lessons[i].id]) return up.lessons[i]; return null; }
  function upSchedule() {
    var map = {};
    days.forEach(function (d) {
      (TL[d.n] || []).forEach(function (it) {
        if (it.kind === 'upwork') it.videos.forEach(function (v) { map[v.id] = { day: d, start: v.start, end: v.end }; });
      });
    });
    return map;
  }
  function toggleDay(d) {
    if (S.day[d.n]) delete S.day[d.n];
    else { var t = todayISO(); d.lessons.forEach(function (id) { if (!S.done[id]) S.done[id] = t; }); S.day[d.n] = t; }
    save();
  }
  function setNote(id, v) { S.notes[id] = v; save(); }
  function setDayNote(n, v) { S.dnotes[n] = v; save(); }
  function setWork(id, v) { S.work[id] = v; save(); }
  function toggleCheck(id) { if (S.checks[id]) delete S.checks[id]; else S.checks[id] = 1; save(); }

  /* ---------- timeline ---------- */
  function videoHTML(v) {
    var l = byId[v.id];
    var done = !!S.done[v.id];
    var split = v.parts > 1;
    var last = !split || v.part === v.parts;
    var meta = split
      ? 'الجزء ' + v.part + ' من ' + v.parts + ' · ' + winSpan(v.start, v.end) + ' · ' + fmtDur(v.watch)
      : winSpan(v.start, v.end) + ' · فيديو ' + fmtDur(v.watch);
    var marks = (v.marks || []).map(function (m) {
      return '<div class="vmark"><span>عند <bdi>' + m.label.replace('دقيقة ', '') + '</bdi> دقيقة</span>قف، خد نفس، وارجع لنفس المكان</div>';
    }).join('');
    return '<div class="vid' + (done ? ' is-done' : '') + '">' +
      '<img class="vid-thumb" loading="lazy" src="assets/thumbs/' + thumb[v.id] + '.jpg" alt="" width="96" height="54">' +
      '<div class="vid-body"><div class="vid-top"><span class="vid-badge">' + badge(l) + '</span>' +
      '<span class="vid-title">' + mix(l.t) + '</span></div>' +
      '<div class="vid-meta">' + meta + '</div>' + marks +
      '<p class="vid-x">' + mix(l.x) + '</p>' +
      '<div class="vid-actions"><a class="btn-open" href="' + esc(l.url) + '" target="_blank" rel="noreferrer">افتح الفيديو</a>' +
      (last ? '<button type="button" class="btn-tick' + (done ? ' is-done' : '') + '" data-act="les" data-id="' + v.id + '" aria-pressed="' + done + '">' + (done ? 'خلصته ✓' : 'علّم') + '</button>'
            : '<span class="vid-next">باقي الفيديو في القعدة اللي بعدها</span>') +
      '</div></div></div>';
  }
  function upVideoHTML(v) {
    var done = !!S.up[v.id];
    return '<div class="vid' + (done ? ' is-done' : '') + '">' +
      '<img class="vid-thumb" loading="lazy" src="assets/thumbs/' + thumb[v.id] + '.jpg" alt="" width="96" height="54">' +
      '<div class="vid-body"><div class="vid-top"><span class="vid-badge">U' + v.n + '</span><span class="vid-title">' + mix(v.t) + '</span></div>' +
      '<div class="vid-meta">' + winSpan(v.start, v.end) + ' · فيديو ' + fmtDur(v.d) + '</div>' +
      '<p class="vid-x">' + mix(v.x) + '</p>' +
      '<div class="vid-actions"><a class="btn-open" href="' + esc(v.url) + '" target="_blank" rel="noreferrer">افتح الفيديو</a>' +
      '<button type="button" class="btn-tick' + (done ? ' is-done' : '') + '" data-act="up" data-id="' + v.id + '" aria-pressed="' + done + '">' + (done ? 'خلصته ✓' : 'علّم') + '</button>' +
      '</div></div></div>';
  }
  function roundHTML(r, num) {
    if (r.type === 'break') {
      return '<div class="rnd rnd-break"><b>نفس قصير · ' + fmtDur(r.minutes) + '</b>' +
        '<span>' + win(r.start, r.end) + ' · قوم من الكرسي، مية، وبص من الشباك</span></div>';
    }
    if (r.type === 'do') {
      return '<div class="rnd rnd-do"><div class="rnd-head"><b>جولة ' + num + ' · تنفيذ</b>' +
        '<span>' + win(r.start, r.end) + ' · ' + fmtDur(r.minutes) + '</span></div>' +
        '<p class="rnd-task">' + mix(r.task) + '</p></div>';
    }
    return '<div class="rnd rnd-watch"><div class="rnd-head"><b>جولة ' + num + ' · فيديو</b>' +
      '<span>' + win(r.start, r.end) + ' · ' + fmtDur(r.minutes) + '</span></div>' +
      r.videos.map(videoHTML).join('') + '</div>';
  }
  var PHASES = [
    ['morning', 'صباح', 'من 8:30 لحد الظهر'],
    ['mid', 'وسط اليوم', 'الظهر والغدا والقعدة التانية'],
    ['asr', 'عصر', 'بعد العصر والقعدة التالتة'],
    ['night', 'ليل', 'من المغرب لحد النوم']
  ];
  function phaseOf(m) { return m < 12 * 60 ? 'morning' : m < 15 * 60 ? 'mid' : m < 17 * 60 ? 'asr' : 'night'; }
  function timelineHTML(day, opts) {
    var items = TL[day.n] || [];
    var now = (opts && opts.live) ? nowMin() : -1;
    var out = '<ol class="tl">';
    var ph = '';
    items.forEach(function (it) {
      var start = it.at != null ? it.at : it.start;
      var p = phaseOf(start);
      if (p !== ph && start >= 8 * 60) {
        ph = p;
        var meta = PHASES.filter(function (x) { return x[0] === p; })[0];
        out += '<li class="ph-divider ph-' + p + '"><b>' + meta[1] + '</b><span>' + meta[2] + '</span></li>';
      }
      var cls = 'tl-item k-' + it.kind + ' ph-' + p;
      if (it.kind === 'block') {
        var rn = 0;
        out += '<li class="' + cls + '"><span class="tl-dot"></span>' +
          '<span class="tl-time">' + win(it.start, it.end) + '</span>' +
          '<div class="tl-block-head"><b>' + it.name + '</b><span class="tl-note">' + fmtDur(it.end - it.start) + '</span></div>' +
          '<div class="tl-sub">' + it.nRounds + ' جولات · ' + fmtDur(it.watch) + ' فيديو + ' + fmtDur(it.doing) + ' تنفيذ</div>' +
          it.rounds.map(function (r) { if (r.type !== 'break') rn++; return roundHTML(r, rn); }).join('') +
          '</li>';
        return;
      }
      if (it.kind === 'upwork') {
        out += '<li class="' + cls + '"><span class="tl-dot"></span><span class="tl-time">' + win(it.at, it.end) + '</span>' +
          '<div class="tl-block-head"><b>قعدة Upwork</b><span class="tl-note">ساعة</span></div>' +
          (it.videos.length
            ? it.videos.map(function (v) { return upVideoHTML(v); }).join('')
            : '<div class="tl-card"><b>ساعة تنفيذ</b>' + esc(it.task || 'عروض وبروفايل') + '</div>') +
          '</li>';
        return;
      }
      var end = it.end != null ? it.end : start;
      var time = (it.kind === 'sleep' || it.kind === 'prayer') && end > start ? win(start, end) : t12(start);
      var note = it.note ? '<span class="tl-note">' + esc(it.note) + '</span>' : '';
      out += '<li class="' + cls + '"><span class="tl-dot"></span><span class="tl-time">' + time + '</span>' +
        '<span class="tl-label">' + esc(it.label) + '</span>' + note + '</li>';
    });
    return out + '</ol>';
  }

  function dayExtras(day) {
    return '<div class="prayers">' + [['fajr', 'الفجر'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']].map(function (p) {
      return '<span>' + p[1] + ' ' + t12(hm(day.times[p[0]])) + '</span>';
    }).join('') + '</div>';
  }
  function hm(t) { var p = t.split(':').map(Number); return p[0] * 60 + p[1]; }

  function dayCardHTML(day, live) {
    return timelineHTML(day, { live: live }) +
      '<label class="les-note"><span>ملاحظات اليوم</span><textarea rows="3" maxlength="600" data-act="dnote" data-id="' + day.n + '" placeholder="عملت إيه، إيه اللي اتكسر، وإيه اللي هتستخدمه في مشروع">' + esc(S.dnotes[day.n] || '') + '</textarea></label>' +
      '<button type="button" class="big-tick' + (S.day[day.n] ? ' is-done' : '') + '" data-act="day" data-id="' + day.n + '">' + (S.day[day.n] ? 'خلصت اليوم ده ✓' : 'علّم إنك خلصت اليوم كله') + '</button>' +
      '<button type="button" class="big-tick ghost" data-act="pfromday" data-id="' + day.n + '">حوّل شغل النهارده لمشروع</button>';
  }

  /* ---------- today ---------- */
  function viewToday() {
    var d = currentDay(), ahead = diff(todayISO(), d.iso);
    var doneInDay = d.lessons.filter(function (id) { return S.done[id]; }).length;
    var pct = Math.round(finishedDays() / 30 * 100), C = 2 * Math.PI * 34;
    var st = d.n === 1 ? 'ده أول يوم في الخطة، وتبدأ وقت ما تحب' : 'ده اليوم ' + d.n + ' من 30';
    var next = days.filter(function (x) { return x.n === d.n + 1; })[0];
    var nowI = nowMin(), nextItem = (TL[d.n] || []).filter(function (it) { return (it.at != null ? it.at : it.start) >= nowI; })[0];
    return '<section class="hero"><div><div class="hero-kicker">إنت هنا</div>' +
      '<h2 class="hero-title">يوم ' + d.n + '</h2>' +
      '<div class="hero-sub">' + d.wd + ' ' + d.label + ' · ' + vids(d.lessons.length) + ' · ' + fmtDur(d.total + d.review + 60) + ' اليوم كله</div>' +
      '<div class="hero-state">' + st + '</div></div>' +
      '<div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle class="track" cx="40" cy="40" r="34"></circle>' +
      '<circle class="fill" cx="40" cy="40" r="34" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 40 40)"></circle></svg><b>' + pct + '%</b></div></section>' +
      '<div class="mini-stats"><div class="mini"><span>خلصت</span><b>' + finishedDays() + ' من 30 يوم</b></div>' +
      '<div class="mini"><span>أيام ورا بعض</span><b>' + (streak() ? streak() + ' يوم' : 'ابدأ النهارده') + '</b></div>' +
      '<div class="mini"><span>فيديوهات اليوم</span><b>' + doneInDay + ' من ' + d.lessons.length + '</b></div></div>' +
      (nextItem ? '<div class="callout"><b>الجاي دلوقتي</b>' + esc(nextItem.label || nextItem.name || '') + ' · ' + t12(nextItem.at != null ? nextItem.at : nextItem.start) + '</div>' : '') +
      '<div class="card"><div class="card-head"><b>يومك بالساعة</b><span>' + d.wd + ' ' + d.label + '</span></div>' +
      dayExtras(d) + dayCardHTML(d, true) + '</div>' +
      '<div class="rest2">' +
      '<div class="rest-card no-phone"><b>نفس قصير · 5 دقايق بعد كل جولة</b><ol><li>قوم من الكرسي، مية، وبص من الشباك.</li><li>الموبايل في أوضة تانية. الراحة الكبيرة بين القعدات أطول: مشي وتنفس.</li></ol></div>' +
      '<div class="rest-card phone"><b>وقت الموبايل · نص ساعة</b><ol><li>ميعاده 9:05 م، بعد آخر سطر في قعدة Upwork.</li><li>مؤقت واحد. خلص، الموبايل يبعد.</li></ol></div></div>' +
      (next ? '<div class="callout"><b>بكرة: يوم ' + next.n + '</b>' + next.wd + ' ' + next.label + ' · ' + vids(next.lessons.length) + ' · ' + fmtDur(next.total + next.review + 60) + '. أول فيديو: ' + mix(byId[next.lessons[0]].t) + '</div>' : '') +
      '<div class="sec" id="install-sec">' + (window.SITE && window.SITE.installCard ? window.SITE.installCard() : '') + '</div>';
  }

  /* ---------- plan ---------- */
  var WEEKS = ['الأسبوع الأول', 'الأسبوع التاني', 'الأسبوع التالت', 'الأسبوع الرابع', 'آخر يومين'];
  var PL2DAY = (function () {
    for (var i = 0; i < days.length; i++) {
      var first = byId[days[i].lessons[0]];
      if (first && first.pl !== '1') return days[i].n;
    }
    return 23;
  })();
  function viewPlan() {
    var open = currentDay().n;
    var out = '<div class="sec"><div class="sec-head"><h2>الخطة كاملة</h2><span>30 يوم · 106 فيديو</span></div>' +
      '<p class="p small">اضغط على أي يوم يفتح بالساعة كاملة. اليوم اللي إنت فيه مفتوح لوحده.</p>';
    [days.slice(0, 7), days.slice(7, 14), days.slice(14, 21), days.slice(21, 28), days.slice(28)].forEach(function (week, wi) {
      var doneW = week.filter(function (d) { return S.day[d.n]; }).length;
      out += '<div class="week"><div class="week-head"><b>' + WEEKS[wi] + '</b><span>أيام ' + week[0].n + ' لـ ' + week[week.length - 1].n + ' · خلصت ' + doneW + ' من ' + week.length + '</span></div>';
      if (week[0].n <= PL2DAY && week[week.length - 1].n >= PL2DAY) {
        out += '<div class="boundary"><b>من هنا تبدأ بلاي ليست ٢ · يوم ' + PL2DAY + '</b>كمّل الشامي كله قبل ما تفتح كريم نبيل. الترتيب مش اختياري.</div>';
      }
      week.forEach(function (d) {
        var isDone = !!S.day[d.n];
        var inDay = d.lessons.filter(function (id) { return S.done[id]; }).length;
        out += '<details class="day' + (isDone ? ' is-done' : '') + '"' + (d.n === open ? ' open' : '') + ' id="day-' + d.n + '">' +
          '<summary><span class="day-num">' + d.n + '</span><span class="day-meta"><b>' + d.wd + ' ' + d.label + '</b><span>' +
          vids(d.lessons.length) + ' · ' + fmtDur(d.total + d.review) + ' تقني + ساعة Upwork' +
          (inDay ? ' · خلصت ' + inDay + '/' + d.lessons.length : '') + '</span></span>' +
          '<span class="day-state">' + (isDone ? 'خلصته ✓' : 'افتح') + '</span></summary>' +
          '<div class="day-body">' + dayExtras(d) + dayCardHTML(d, false) + '</div></details>';
      });
      out += '</div>';
    });
    return out + '</div>';
  }

  window.SITE = {
    S: S, save: save, days: days, lessons: lessons, up: up, byId: byId, dayOf: dayOf, upById: upById, TL: TL,
    addProject: function (p) {
      S.projects = S.projects || [];
      p.id = 'p' + Date.now() + Math.floor(Math.random() * 1000);
      p.created = new Date().toISOString().slice(0, 10);
      S.projects.unshift(p); save(); return p;
    },
    setProject: function (id, patch) {
      (S.projects || []).forEach(function (p) { if (p.id === id) for (var k in patch) p[k] = patch[k]; });
      save();
    },
    delProject: function (id) {
      S.projects = (S.projects || []).filter(function (p) { return p.id !== id; }); save();
    },
    esc: esc, mix: mix, t12: t12, win: win, fmtDur: fmtDur, badge: badge, todayISO: todayISO, diff: diff,
    streak: streak, finishedDays: finishedDays, doneCount: doneCount, currentDay: currentDay,
    toggleLesson: toggleLesson, toggleUp: toggleUp, upDone: upDone, upNext: upNext, upSchedule: upSchedule, toggleDay: toggleDay, setNote: setNote, setDayNote: setDayNote,
    setWork: setWork, toggleCheck: toggleCheck, timelineHTML: timelineHTML,
    viewToday: viewToday, viewPlan: viewPlan, vids: vids, winSpan: winSpan
  };
})();
