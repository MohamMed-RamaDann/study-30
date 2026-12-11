/* الشغل، Upwork، النظام، التنقل، التثبيت */
(function () {
  var A = window.SITE, esc = A.esc, mix = A.mix, days = A.days, up = A.up, byId = A.byId, TL = A.TL;
  var t12 = A.t12, fmtDur = A.fmtDur, S = A.S, win = A.win;
  function thumbOf(url) { return String(url).split('/').pop(); }

  var CHECKLIST = [
    ['profile', 'البروفايل: صورة واضحة، وعنوان بنتيجة ("أتمتة بتفضل شغالة") مش "n8n expert"'],
    ['demos', '3 ديمو حقيقية في الـ portfolio، كل واحد بلينك workflow وفيديو دقيقة'],
    ['skills', 'المهارات مكتوبة: n8n, API, AI Agents, RAG, JSON, Webhooks'],
    ['english', 'قسم اللغة الإنجليزي بجمل سليمة (ده فلتر عند كتير من العملاء)'],
    ['connects', 'رصيد Connects مش أقل من 40 قبل ما تبدأ العروض'],
    ['filter', 'فلتر البحث: وظايف آخر 24 ساعة، أقل من 10 عروض، وعميل verified'],
    ['five', '5 عروض في اليوم، كل واحد مكتوب مخصوص للوظيفة'],
    ['reply', 'الرد على أي رسالة في أقل من 12 ساعة'],
    ['call', 'مكالمة 15 دقيقة قبل أي مشروع: الـ workflow الحالي، حجم البيانات، مين هيستخدمه'],
    ['first', 'أول مشروع صغير 100 لـ 200 دولار، الهدف منه ريفيو مش فلوس'],
    ['handover', 'التسليم: فيديو شرح + ملف توثيق + الوصول للـ workflow'],
    ['review', 'اطلب الريفيو بعد التسليم بيومين، واسأل عن عميل تاني']
  ];

  var PROPOSAL = 'Hi [name],\n\nYou need [the outcome in one line, in their words]. I build n8n automations that keep running after handover: error handling, retries, logging, and a short Loom walkthrough for your team.\n\nClosest thing I built: [one line about a workflow with the same shape]. [Demo link or screenshot.]\n\nFor this job I would:\n1. [step one, concrete]\n2. [step two, concrete]\n3. [step three, concrete]\n\nI can start today and show a working first version in [3-5] days. If the first version is not what you expected, you do not pay for it.\n\nOne question so I do not build the wrong thing: [a real question about their stack, volume, or trigger].\n\n[Your name]';

  var SOURCES = [
    ['https://www.upworkxray.com/blog/ai-automation-freelance-rates-upwork', 'Upwork X-Ray: أسعار الأتمتة والـ AI، 29 أكتوبر 2026'],
    ['https://www.upworkxray.com/blog/upwork-hourly-rates', 'Upwork X-Ray: أسعار الساعة بالمهارة، 22 أكتوبر 2026'],
    ['https://www.upworkinsights.com/rates/n8n-experts', 'Upwork Insights: أسعار n8n، 3 ديسمبر 2026'],
    ['https://flconsole.com/research/n8n-jobs-upwork', 'flconsole: وظايف n8n على Upwork، أكتوبر ونوفمبر 2026'],
    ['https://support.upwork.com/hc/en-us/articles/211062898-About-Connects-costs-uses-balances-and-expiration', 'Upwork Help: الـ Connects'],
    ['https://www.upwork.com/pricing/freelancer', 'Upwork: رسوم الفريلانسر'],
    ['https://michaelliendo.com/en/notes/primer-cliente-upwork', 'Michael Liendo: أول عميل على Upwork، 16 أكتوبر 2026'],
    ['https://aladhan.com/prayer-times-api', 'Aladhan: مواقيت الصلاة لكفر الزيات، طريقة الهيئة المصرية العامة للمساحة'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC7044622/', 'Kang & Kurtzberg: راحة الموبايل والتكلفة الذهنية، Journal of Behavioral Addictions، 2019'],
    ['https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0272460', 'Albulescu وآخرون: مراجعة الراحات القصيرة، PLoS ONE، 2022'],
    ['https://www.journals.uchicago.edu/doi/full/10.1086/691462', 'Ward وآخرون: وجود الموبايل وتركيزك، JACR، 2017'],
    ['https://pubmed.ncbi.nlm.nih.gov/21688924/', 'Masicampo & Baumeister: كتابة الخطة بتوقف التفكير المتسلل، JPSP، 2011'],
    ['https://youtube.com/playlist?list=PLZ42ZUInDWC79Bw1K_tYQhUPfFRV7fy8v', 'بلاي ليست ١ · AI Plus (محمد الشامي)'],
    ['https://youtube.com/playlist?list=PLLHIYYlcgk6KN58UnPm8q1btNHLDJlYto', 'بلاي ليست ٢ · كريم نبيل'],
    ['https://youtube.com/playlist?list=PLu3BfVDe4WGHIDnf9yH3KjF9YJdXGrV_S', 'بلاي ليست ٣ · كورس Upwork (قناة السباعي)']
  ];

  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'اتنسخ ✓'; setTimeout(function () { btn.textContent = t; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'مقدرتش أنسخ، علّم وانسخ بإيدك'; }
      document.body.removeChild(ta);
    }
  }

  /* ---------- شغلك ---------- */
  function viewWork() {
    var entries = Object.keys(S.done).map(function (id) {
      return { id: id, l: byId[id], date: S.done[id], day: A.dayOf[id] };
    }).filter(function (e) { return e.l; })
      .sort(function (a, b) { return (b.date || '').localeCompare(a.date || '') || a.day - b.day; });
    var withLink = entries.filter(function (e) { return (S.work[e.id] || '').trim(); }).length;
    var withNote = entries.filter(function (e) { return (S.notes[e.id] || '').trim(); }).length;
    var out = '<div class="sec"><div class="sec-head"><h2>شغلك</h2><span>بيتبني لوحده</span></div>' +
      '<p class="p">كل فيديو بتعلّمه بيتسجل هنا بتاريخه واللي المفروض تطلع بيه. اللي فاضل عليك: تحط لينك الإثبات (الـ workflow أو صورة أو فيديو دقيقة). بعد 30 يوم القايمة دي بورتفوليو الشغل بتاعك.</p>' +
      '<div class="mini-stats' + (entries.length ? '' : ' is-empty') + '"><div class="mini"><span>قطعة شغل</span><b>' + entries.length + ' من 106</b></div>' +
      '<div class="mini"><span>فيها لينك</span><b>' + withLink + '</b></div>' +
      '<div class="mini"><span>فيها ملاحظاتك</span><b>' + withNote + '</b></div></div>';
    if (!entries.length) {
      return out + '<div class="empty"><b>لسه مفيش شغل متسجل</b>أول ما تعلّم أول فيديو من صفحة "النهارده"، هيتسجل هنا لوحده بتاريخه واللي المفروض تطلع بيه.</div></div>';
    }
    var text = entries.map(function (e) {
      var link = (S.work[e.id] || '').trim(), note = (S.notes[e.id] || '').trim();
      return '- [x] ' + e.l.t + ' (يوم ' + e.day + (e.date ? ' · ' + e.date : '') + ')\n  - ' + e.l.x +
        (note ? '\n  - ملاحظتي: ' + note : '') + (link ? '\n  - إثبات: ' + link : '');
    }).join('\n');
    window.__workExport = text;
    out += '<div class="card"><div class="card-head"><b>سجل الشغل</b><span>الأحدث الأول</span></div>' +
      entries.map(function (e) {
        var note = (S.notes[e.id] || '').trim();
        return '<div class="work-item"><div class="work-top"><span class="vid-badge">' + A.badge(e.l) + '</span>' +
          '<a class="les-title" href="' + esc(e.l.url) + '" target="_blank" rel="noreferrer">' + mix(e.l.t) + '</a>' +
          '<span class="work-date">' + esc(e.date || 'يوم ' + e.day) + '</span></div>' +
          '<p class="work-x"><b>اللي طلعت بيه:</b> ' + mix(e.l.x) + '</p>' +
          (note ? '<p class="work-note">ملاحظتك: ' + esc(note) + '</p>' : '') +
          '<label class="work-link"><span>لينك الإثبات (اختياري)</span><input type="url" dir="ltr" inputmode="url" data-act="work" data-id="' + e.id + '" value="' + esc(S.work[e.id] || '') + '" placeholder="https://..."></label></div>';
      }).join('') +
      '<div style="margin-top:12px"><button type="button" class="copy" data-act="copywork">انسخ سجل الشغل كله</button></div></div>' +
      '<div class="card"><div class="card-head"><b>إزاي السجل يتحول لشغل بفلوس</b></div><ol class="steps">' +
      '<li>اختار 3 قطع فيها تنفيذ حقيقي، وسجّل لكل واحدة فيديو دقيقة: المشكلة، الـ workflow، النتيجة.</li>' +
      '<li>حط التلاتة في بروفايل Upwork كـ portfolio items، وفي لينكدإن كـ projects.</li>' +
      '<li>كل أسبوع ارجع للسجل واختار أقوى قطعة وحسّنها: error handling، retries، وتوثيق.</li></ol></div></div>';
    return out;
  }

  /* ---------- Upwork ---------- */
  function viewUpwork() {
    var facts = [
      ['شغل n8n جديد بيعرض', '25 دولار في الساعة (الوسيط)'],
      ['مستوى مبتدئ', '14 دولار في الساعة'],
      ['اللي العملاء دفعوه فعلاً', '16 دولار في الساعة'],
      ['نص السوق', 'من 15 لـ 32 دولار'],
      ['محترف', '32 دولار · AI agents 36'],
      ['بروفايلات فوق 10 آلاف دولار', 'الوسيط 30 · أعلى 10% من 65'],
      ['مشروع ثابت السعر', 'الوسيط 100 دولار'],
      ['وظايف n8n جديدة', 'حوالي 13 وظيفة في اليوم']
    ];
    var doneChecks = CHECKLIST.filter(function (c) { return S.checks[c[0]]; }).length;
    var totalMin = up.lessons.reduce(function (s, l) { return s + l.d; }, 0);
    var totalEff = up.lessons.reduce(function (s, l) { return s + l.e; }, 0);
    return '<div class="sec"><div class="sec-head"><h2>Upwork</h2><span>الساعة الرابعة</span></div>' +
      '<div class="card"><div class="card-head"><b>ساعة Upwork كل يوم</b><span>قعدة لوحدها · 8:00 م</span></div>' +
      '<p class="p">الساعة الرابعة قعدة لوحدها بعد قعدة العصر والليل، عشان ما تخلطش تعلّم الأداة بتعلّم بيعها. كورس قناة السباعي: ' + up.lessons.length + ' فيديو، ' + fmtDur(totalMin) + ' مشاهدة، موزعين على أول 6 أيام. التنفيذ والملاحظات مش بيتقاسوا بالدقايق، خد وقتك فيهم. بعد كده الساعة بتتحول تنفيذ: بروفايل، قطع شغل، و5 عروض يوميًا.</p>' +
      '<div class="dl" style="margin-top:12px"><a class="btn-open" href="#course" data-tab="course">افتح الكورس كامل · ' + up.lessons.length + ' فيديو بوقتهم</a></div>' +
      '<p class="p small" style="margin-top:10px">كل فيديو في الكورس له وقته على الساعة جوه قعدة Upwork، وتقدّمك محفوظ فيديو فيديو.</p></div>' +

      '<div class="card"><div class="card-head"><b>أسعار السوق</b><span>منشورة ومتحققة</span></div><div class="facts">' +
      facts.map(function (f) { return '<div><span>' + f[0] + '</span><b>' + f[1] + '</b></div>'; }).join('') + '</div></div>' +
      '<p class="p">السوق مش فاضي: في 12 شهر اتسجل 5728 وظيفة n8n و7357 وظيفة AI agents، ونصيب الـ AI agents بيزيد 8% كل تلات شهور بينما Zapier نازل 20%. وأصعب حاجة أول شغلانة: 9 من أول 10 بروفايلات مكتوب فيها n8n، وواحد أو اتنين بس بيعرضوا workflows بتفضل شغالة.</p>' +
      '<div class="card"><div class="card-head"><b>تقديري للدخل</b><span>تقدير مش رقم منشور</span></div>' +
      '<div class="table-wrap"><table class="t"><thead><tr><th></th><th>بعد 3 شهور</th><th>بعد 6 شهور</th><th>بعد سنة</th></tr></thead><tbody>' +
      '<tr><td>الشغل</td><td>0 لـ 1 مشروع</td><td>1 لـ 3 مشاريع</td><td>2 لـ 5 أو عميل شهري</td></tr>' +
      '<tr><td>ساعات مدفوعة</td><td>0 لـ 10</td><td>10 لـ 25</td><td>20 لـ 40</td></tr>' +
      '<tr><td>سعر الساعة</td><td>12 لـ 15</td><td>15 لـ 22</td><td>20 لـ 30</td></tr>' +
      '<tr><td>الدخل الشهري</td><td>0 لـ 150 دولار</td><td>150 لـ 500 دولار</td><td class="best">500 لـ 1500 دولار</td></tr>' +
      '</tbody></table></div></div>' +
      '<div class="callout"><b>الأرقام دي تقديري</b>أسعار الساعة والوسيط منشورة ومصادرها في تاب النظام. الدخل الشهري مبني على الوسيط ومن 20 لـ 40 ساعة شغل في الشهر.</div>' +
      '<div class="card"><div class="card-head"><b>قالب البروبوزال</b><span>5 سطور بتتغير</span></div>' +
      '<p class="p small" style="margin-bottom:8px">بالإنجليزي لأن أغلب العملاء بيكتبوا إنجليزي. اللي بين قوسين هو اللي بتغيّره.</p>' +
      '<div class="proposal">' + esc(PROPOSAL) + '</div>' +
      '<div style="margin-top:10px"><button type="button" class="copy" data-act="copyproposal">انسخ القالب</button></div>' +
      '<div class="callout" style="margin-top:10px"><b>قبل ما تبعت</b>متبعتش القالب زي ما هو. أول سطر من كلام الوظيفة، والخطوات تذكر أدوات العميل بالاسم.</div></div>' +
      '<div class="card"><div class="card-head"><b>شيك ليست أول شغلانة</b><span>' + doneChecks + ' من ' + CHECKLIST.length + '</span></div><ul class="checklist">' +
      CHECKLIST.map(function (c) {
        var on = !!S.checks[c[0]];
        return '<li><button type="button" class="check' + (on ? ' is-done' : '') + '" data-act="check" data-id="' + c[0] + '" aria-pressed="' + on + '"><span class="box">' + (on ? '✓' : '') + '</span><span>' + esc(c[1]) + '</span></button></li>';
      }).join('') + '</ul></div>' +
      '<ol class="steps">' +
      '<li>بعد يوم 10 تقدر تعمل أتمتة كاملة، وبعد يوم 20 agent. اعمل 3 ديمو: نظام أوردرات، RAG على ملفات، وبوت واتساب.</li>' +
      '<li>اكتب البروفايل بنتيجة مش بأداة. متكتبش "n8n expert" زي 9 من 10.</li>' +
      '<li>5 عروض يوميًا على وظايف آخر ساعة، أقل من 10 عروض، وعميل verified. الـ Connect بـ 0.15 دولار.</li>' +
      '<li>أول شغلانة 100 لـ 200 دولار عشان الريفيو. الريفيو الأول أغلى من الفلوس.</li>' +
      '<li>بعد 3 ريفيوهات ارفع سعرك 5 دولارات كل مرة لحد 25.</li>' +
      '<li>جهّز استلام الفلوس قبل القبض: Payoneer أو حساب بنكي. Upwork بياخد من 0% لـ 15%.</li></ol>' +
      '<p class="p small">واحد مطور عمل 16 عرض في 5 أيام ودخل أول عميل بـ 150 دولار (اتبقى له 127.50 بعد الرسوم)، وتاني خده بعد 3 أسابيع من العروض اليومية. خطتك الواقعية: من 3 لـ 8 أسابيع عروض يومية.</p></div>' + playbookHTML();
  }


  /* ---------- كورس Upwork (السباعي) ---------- */
  function viewCourse() {
    var sch = A.upSchedule();
    var done = A.upDone(), total = up.lessons.length;
    var pct = Math.round(done / total * 100);
    var C = 2 * Math.PI * 34;
    var next = A.upNext();
    var totalMin = up.lessons.reduce(function (s, l) { return s + l.d; }, 0);
    var out = '<div class="sec"><div class="sec-head"><h2>كورس Upwork</h2><span>قناة السباعي · ' + total + ' فيديو</span></div>' +
      '<section class="hero"><div><div class="hero-kicker">الكورس</div>' +
      '<h2 class="hero-title">' + done + ' من ' + total + '</h2>' +
      '<div class="hero-sub">' + fmtDur(totalMin) + ' فيديو · بيتفرج عليه جوه ساعة Upwork، يوم واحد ورا يوم</div>' +
      '<div class="hero-state">' + (next ? 'الجاي: U' + next.n + ' · ' + (sch[next.id] ? sch[next.id].day.wd + ' ' + sch[next.id].day.label + ' · ' + t12(sch[next.id].start) : 'بعد ما تخلص اللي قبله') : 'خلصت الكورس كله ✓') + '</div></div>' +
      '<div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle class="track" cx="40" cy="40" r="34"></circle>' +
      '<circle class="fill" cx="40" cy="40" r="34" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 40 40)"></circle></svg><b>' + pct + '%</b></div></section>' +
      '<p class="p">ده مش ملحق: الفيديوهات دي متوزعة على أول ' + up.lessons.length + ' يوم جوه قعدة Upwork، وكل واحد له وقته على الساعة. امشي بالترتيب، وعلّم كل فيديو لما تخلصه.</p>';

    out += '<div class="course">' + up.lessons.map(function (l) {
      var on = !!A.S.up[l.id];
      var slot = sch[l.id];
      return '<div class="course-item' + (on ? ' is-done' : '') + '">' +
        '<img class="vid-thumb" loading="lazy" src="assets/thumbs/' + thumbOf(l.url) + '.jpg" alt="" width="96" height="54">' +
        '<div class="course-body">' +
        '<div class="vid-top"><span class="vid-badge">U' + l.n + '</span><span class="vid-title">' + mix(l.t) + '</span></div>' +
        '<div class="vid-meta">' + fmtDur(l.d) + (slot ? ' · يوم ' + slot.day.n + ' · ' + slot.day.wd + ' ' + slot.day.label : ' · لسه مش مجدول') + '</div>' +
        (slot ? '<div class="vid-meta tm-line">' + A.winSpan(slot.start, slot.end) + '</div>' : '') +
        '<p class="vid-x">' + mix(l.x) + '</p>' +
        '<div class="vid-actions"><a class="btn-open" href="' + esc(l.url) + '" target="_blank" rel="noreferrer">افتح الفيديو</a>' +
        '<button type="button" class="btn-tick' + (on ? ' is-done' : '') + '" data-act="up" data-id="' + l.id + '" aria-pressed="' + on + '">' + (on ? 'خلصته ✓' : 'علّم') + '</button></div>' +
        '</div></div>';
    }).join('') + '</div>';

    out += '<div class="callout"><b>إزاي الكورس بيشتغل مع الخطة</b>أول 6 أيام فيهم فيديوهات الكورس جوه قعدة Upwork بالساعة. بعد كده القعدة بيتحول تنفيذ: بروفايل، قطع شغل، و5 عروض في اليوم. لو فاتك يوم، الفيديو مش بيطير: رجّع لصفحة اليوم بتاعه والوقت مكتوب جنبه.</div>' +
      '<div class="card"><div class="card-head"><b>ترتيب الفيديوهات</b><span>زي ما هي في البلاي ليست</span></div>' +
      '<div class="facts"><div><span>عدد الفيديوهات</span><b>' + total + '</b></div>' +
      '<div><span>إجمالي المشاهدة</span><b>' + fmtDur(totalMin) + '</b></div>' +
      '<div><span>بتنزل في الأيام</span><b>1 – ' + up.lessons.length + '</b></div>' +
      '<div><span>معاك خلصته</span><b>' + done + ' من ' + total + '</b></div></div></div></div>';
    return out;
  }

  /* ---------- النظام ---------- */
  function modelDay() {
    var items = TL[1] || [];
    return '<ul class="timeline">' + items.map(function (it) {
      var start = it.at != null ? it.at : it.start, end = it.end != null ? it.end : start;
      var time = it.kind === 'sleep' && end > start ? A.win(start, end) : t12(start);
      var label = it.name || it.label || '';
      return '<li class="' + (it.kind === 'block' || it.kind === 'upwork' ? 'is-block' : '') + '"><time>' + time + '</time><span><b>' + esc(label) + '</b>' +
        (it.note ? '<span>' + esc(it.note) + '</span>' : '') + '</span></li>';
    }).join('') + '</ul>';
  }

  function installCard() {
    var installed = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    if (installed) return '';
    var supported = 'Notification' in window;
    var perm = supported ? Notification.permission : 'unsupported';
    var permText = perm === 'granted' ? 'مفعّل' : perm === 'denied' ? 'مقفول من إعدادات المتصفح' : perm === 'unsupported' ? 'المتصفح ده مش بيدعمها' : 'لسه مش مفعّل';
    return '<div class="card install-card"><div class="card-head"><b>ثبّت التطبيق على موبايلك</b><span>يشتغل من غير نت</span></div>' +
      '<p class="p">افتخ من متصفح حقيقي: <b>Chrome</b> على أندرويد، <b>Safari</b> على الآيفون، أو <b>Chrome / Edge</b> على الكمبيوتر. لو فتحت اللينك جوه واتساب، اضغط القائمة واختار "افتح في المتصفح"، لأن متصفح واتساب نفسه مش بيعرض زرار التثبيت.</p>' +
      '<ol class="install-steps">' +
      '<li><b>أندرويد (Chrome):</b> افتح اللينك، دوس على التلات نقط فوق يمين، واختار "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".</li>' +
      '<li><b>آيفون (Safari):</b> افتح اللينك في Safari، دوس على زرار المشاركة (المربع اللي طالع منه سهم)، انزل واختار "إضافة إلى الشاشة الرئيسية"، وبعدين "إضافة".</li>' +
      '<li><b>ويندوز (Chrome أو Edge):</b> افتح اللينك، ودوس على أيقونة التثبيت اللي جنب عنوان الموقع فوق، أو من القائمة اختار "تثبيت" .</li></ol>' +
      '<div class="dl">' +
      '<a class="btn-open" href="plan-30-days.ics" download>نزّل الخطة على تقويم موبايلك (.ics)</a>' +
      '<button type="button" class="copy" data-act="notify">فعّل تنبيهات القعدات وأنا فاتح التطبيق</button>' +
      '</div>' +
      '<div class="callout" style="margin-top:12px"><b>عن التنبيهات، بصراحة</b>الرنين المضمون بييجي من ملف التقويم اللي فوق: كل قعدة وكل فيديو فيه منبه قبل بدايته بـ5 دقايق على 30 يوم. التنبيهات جوه التطبيق بتشتغل بس وهو مفتوح، والمتصفح مش بيضمن ينبّهك في الخلفية. حالة التنبيه دلوقتي: ' + esc(permText) + '.</div>' +
      '</div>';
  }
  A.installCard = installCard;

  function viewSystem() {
    var facts = [
      ['المدة', '30 يوم · 4 ساعات في اليوم'],
      ['يبدأ', 'السبت 12 ديسمبر 2026'],
      ['يخلص', 'الأحد 10 يناير 2027'],
      ['الفيديوهات', '106 درس في 44 ساعة + 11 فيديو Upwork'],
      ['بلاي ليست ١ (الشامي)', '80 درس · لحد يوم 22'],
      ['بلاي ليست ٢ (كريم)', '26 درس · من يوم 23'],
      ['الساعة الرابعة', 'كورس Upwork · أول 6 أيام، وبعدها تنفيذ']
    ];
    return '<div class="sec"><div class="sec-head"><h2>النظام</h2><span>الصورة الكبيرة</span></div>' +
      '<div class="card"><div class="facts">' + facts.map(function (f) { return '<div><span>' + f[0] + '</span><b>' + f[1] + '</b></div>'; }).join('') + '</div></div>' +
      '<p class="p">مجموع الفيديوهات 44 ساعة في 30 يوم، يعني حوالي ساعة ونص فيديو كل يوم غير ساعة Upwork. التنفيذ مش محسوب بالدقايق: انت اللي بتحدده على مهلك في مكانه (قعدة Upwork أو بعد الفيديو).</p>' +
      installCard() +
      '<div class="card"><div class="card-head"><b>اليوم بالساعة</b><span>نموذج يوم كامل</span></div>' + modelDay() +
      '<div class="callout"><b>المواقيت بتتغير خلال الشهر</b>الفجر من 5:04 لـ 5:23 ص، والمغرب من 4:55 لـ 5:12 م، والعشاء من 6:18 لـ 6:35 م بين 11 ديسمبر و9 يناير. جامعك ممكن يفرق دقيقتين، فامشي على أذان الجامع.</div></div>' +
      '<div class="card"><div class="card-head"><b>الراحتين</b><span>واحدة بترجّع تركيزك والتانية مكافأة</span></div>' +
      '<div class="table-wrap"><table class="t"><thead><tr><th></th><th>راحة من غير موبايل</th><th>وقت الموبايل</th></tr></thead><tbody>' +
      '<tr><td>إمتى</td><td>بعد كل قعدة، على طول</td><td>مرة واحدة، 10:05 م</td></tr>' +
      '<tr><td>المدة</td><td>10 دقايق</td><td>نص ساعة</td></tr>' +
      '<tr><td>تعمل إيه</td><td>مية، شباك أو سطوح، تمدد، مشي في البيت</td><td>رسايل وسوشيال ويوتيوب</td></tr>' +
      '<tr><td>الشرط</td><td>الموبايل بره الأوضة أو في الدرج</td><td>قعدة واحد بمؤقت</td></tr>' +
      '<tr><td>الفايدة</td><td>بترجّع تركيزك فعلاً</td><td>مكافأة، مش راحة</td></tr></tbody></table></div>' +
      '<div class="rest2"><div class="rest-card no-phone"><b>الراحة من غير موبايل</b><ol>' +
      ['اقفل اللابتوب وقوم من الكرسي.', 'اشرب كوباية مية كاملة.', 'اقف على الشباك وابص على حاجة بعيدة دقيقتين.', 'اتمدد أو امشي في البيت.', 'عينك تعبانة؟ اقفلهم دقيقة من غير شاشة.', 'ممنوع: موبايل، سكرول، يوتيوب، رسايل.'].map(function (x) { return '<li>' + x + '</li>'; }).join('') +
      '</ol></div><div class="rest-card phone"><b>وقت الموبايل</b><ol>' +
      ['ميعاده 9:05 م، بعد آخر سطر في قعدة Upwork.', 'أثناء القعدة والراحة الأولى، الموبايل في أوضة تانية.', 'نص ساعة واحدة بمؤقت، وبعدها الموبايل يبعد.', 'جاتلك فكرة؟ اكتبها في ملاحظات اليوم وارجع.'].map(function (x) { return '<li>' + x + '</li>'; }).join('') +
      '</ol></div></div>' +
      '<div class="callout"><b>ليه الراحة من غير شاشة</b>في تجربة على 414 شخص، اللي ريّحوا على الموبايل رجعوا أبطأ وحلّوا أناجرام أقل في النص التاني من المهمة، مقارنة باللي ريّحوا على ورق أو على شاشة كمبيوتر أو من غير راحة. ومراجعة 22 دراسة (2335 شخص) لقت إن الراحات القصيرة بترجّع النشاط وبتقلل التعب، لكن مفيش أثر واضح على الأداء نفسه، وإن الراحة الأطول بتساعد أكتر. ومجرد وجود الموبايل جنبك بيقلل اللي فاضل من قدرتك على التركيز.</div>' +
      '<div class="callout"><b>ليه آخر سطر قبل ما تقوم بعد كل قعدة</b>الحاجة اللي لسه ما خلصتهاش بتفضل شغالة في دماغك. في 5 تجارب، اللي كتبوا خطة محددة للحاجة الناقصة بطلت الأفكار تقاطعهم. عشان كده آخر سطر سطر واحد: آخر حاجة عملتها، وأول خطوة بعدها.</div></div>' +
      '<div class="card"><div class="card-head"><b>المصادر</b><span>كل رقم له مصدر أو مكتوب إنه تقدير</span></div><ul class="sources">' +
      SOURCES.map(function (s) { return '<li><a href="' + esc(s[0]) + '" target="_blank" rel="noreferrer">' + esc(s[1]) + '</a></li>'; }).join('') + '</ul></div></div>';
  }

  /* ---------- تنبيهات ---------- */
  var timers = [];
  function scheduleToday() {
    timers.forEach(clearTimeout); timers = [];
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var d = A.currentDay(), items = TL[d.n] || [], now = new Date(), base = new Date();
    items.forEach(function (it) {
      var start = it.at != null ? it.at : it.start;
      var when = new Date(base.getFullYear(), base.getMonth(), base.getDate(), Math.floor(start / 60), start % 60, 0, 0);
      var ms = when - now;
      if (ms > 1000 && ms < 5 * 3600 * 1000) {
        timers.push(setTimeout(function () {
          try { new Notification('يوم ' + d.n + ' · ' + t12(start), { body: (it.name || it.label || '') + ' — ' + (it.note || 'يلا نبدأ'), icon: 'assets/icons/icon-192.png', tag: 'blk' + start }); } catch (e) {}
        }, ms));
      }
    });
  }

  /* ---------- خطة اللي يخليك تبان مختلف ---------- */
  var PROFILE_TITLE = 'n8n Automation Builder | Lead & Invoice Workflows | Working demo in 3 days';
  var PROFILE_OVERVIEW = 'Most small teams lose 5-10 hours a week to copy-paste work: leads from forms and WhatsApp into a sheet, invoices from email into an accounting tool, support messages into the right folder. I build n8n workflows that do that automatically, with error handling and a daily summary so you can see it working.\n\nWhat you get:\n1) A working n8n workflow you own (JSON export, cloud or self-hosted).\n2) A 2-minute screen recording of it running on your data.\n3) A one-page handover doc, in plain language.\n\nTypical builds: form or WhatsApp lead to CRM plus Slack alert; Gmail invoices to Google Sheets and Drive; support inbox triage with AI summaries; weekly report from Sheets to email.\n\nSend me one example of the manual task you repeat every week and I will reply with the exact steps I would automate, free, within 24 hours.';

  var STARTERS = [
    ['ليدز الفورم والواتساب على الشيت', 'أول ما حد يملا فورم أو يبعت واتساب، الليد يتسجل في Google Sheets، ويجيلك تنبيه على تليجرام، ورسالة متابعة تمشي لوحدها بعد يوم.', 'عيادة صغيرة، مكتب عقاري، وكالة بتشتري إعلانات', '80 لـ 250 دولار للمشروع'],
    ['فواتير الإيميل على الشيت', 'n8n بيقرا الإيميل، بيسحب الـ PDF، والذكاء الاصطناعي بيطلّع التاريخ والمبلغ واسم الشركة، ويتسجل صف في الشيت ونسخة على درايف.', 'محاسب فريلانس، محل، شركة صغيرة', '120 لـ 350 دولار'],
    ['رد آلي على واتساب', 'واتساب بزنس + n8n + ذكاء اصطناعي: بيجاوب الأسئلة المتكررة، وبيحوّل لبني آدم لما السؤال يخرج عن النص.', 'متجر إلكتروني، عيادة، مطعم', '200 لـ 500 دولار'],
    ['تقارير أسبوعية أوتوماتيك', 'كل يوم حد الصبح: بيسحب أرقام الشيت أو الإعلانات، بيكتب ملخص 5 سطور، وبيبعت على الإيميل أو سلاك.', 'صاحب وكالة، مسوّق، مدير', '80 لـ 200 دولار + 30 لـ 60 دولار شهري للمتابعة'],
    ['محتوى من فيديو واحد لعشر بوستات', 'فيديو يوتيوب أو مقال → تفريغ → ملخص → 10 بوستات + مسودة نشرة بريدية، كله في شيت واحد.', 'صانع محتوى، كاتب، مدرب', '100 لـ 300 دولار']
  ];

  function playbookHTML() {
    return '<div class="sec"><div class="sec-head"><h2>خطة اللي يخليك تبان مختلف</h2><span>لحد أول 3 ريفيوهات</span></div>' +
      '<div class="card"><div class="card-head"><b>عنوان البروفايل</b><span>انسخه زي ما هو</span></div>' +
      '<div class="proposal">' + esc(PROFILE_TITLE) + '</div>' +
      '<div style="margin-top:8px"><button type="button" class="copy" data-act="copytitle">انسخ العنوان</button></div>' +
      '<div class="card-head" style="margin-top:16px"><b>نص البروفايل</b><span>إنجليزي وجاهز للصق</span></div>' +
      '<div class="proposal">' + esc(PROFILE_OVERVIEW) + '</div>' +
      '<div style="margin-top:8px"><button type="button" class="copy" data-act="copyoverview">انسخ النص</button></div>' +
      '<div class="callout" style="margin-top:10px"><b>ليه ده أحسن من "n8n expert"</b>أول سطر بيقول المشكلة اللي بتحلها والوقت اللي بتوفره، مش اسم الأداة. العميل بيدور على النتيجة.</div></div>' +
      '<div class="card"><div class="card-head"><b>أول 5 مشاريع تعملها</b><span>من اللي بتتعلمه بالظبط</span></div>' +
      STARTERS.map(function (s, i) {
        return '<div class="starter"><b>' + (i + 1) + '. ' + esc(s[0]) + '</b>' +
          '<p class="p small">بيعمل إيه: ' + esc(s[1]) + '</p>' +
          '<p class="p small">مين بيشتريه: ' + esc(s[2]) + '</p>' +
          '<p class="p small">بيجيب كام: <b>' + esc(s[3]) + '</b> (تقديري)</p></div>';
      }).join('') +
      '<div class="callout"><b>الأرقام دي تقديري</b>مبنية على وسيط ساعة n8n اللي في تاب النظام (من 15 لـ 32 دولار) وعلى مقاس المشروع، ومش وعد بدخل. اللي بيفرق فعلاً أول 3 ريفيوهات.</div></div>' +
      '<div class="card"><div class="card-head"><b>إزاي تعرض المشروع</b><span>تلات حاجات بيفرقوا</span></div><ol class="steps">' +
      '<li><b>قبل وبعد:</b> صورة للشيت وهو فاضي، وصورة بعد الأتمتة. أو فيديو 20 ثانية للفورم وهو بيتبعت والصف بيظهر قدام عينه.</li>' +
      '<li><b>فيديو دقيقتين:</b> سجّل الشاشة وانت بتشغّل الـ workflow على بيانات حقيقية، بالساعة ظاهرة، من غير مونتاج.</li>' +
      '<li><b>رقم واحد:</b> "وفّرت 6 ساعات في الأسبوع". قيسه قبل وبعد، واكتبه في أول سطر من وصف المشروع.</li>' +
      '<li><b>سمّي المشروع باسم المشكلة</b> مش باسم الأداة: "ليدز الواتساب بتوصل للشيت لوحدها" أحسن من "n8n WhatsApp workflow".</li></ol></div>' +
      '<div class="card"><div class="card-head"><b>النيش</b><span>قوله بصوت عالي</span></div>' +
      '<p class="p">اختار نوع عميل واحد (عيادات صغيرة أو وكالات تسويق) واكتبه في العنوان، وفي أول سطر من البروفايل، وفي أول سطر من كل عرض. بدل "أعمل أي حاجة"، اكتب "بأتمت عيادات: المواعيد والتذكيرات والليدز". التخصص بيخلي اللي في نفس المجال يحس إنك بتفهمه، وبيقلل اللي بتنافسه.</p></div>' +
      '<div class="card"><div class="card-head"><b>السعر</b><span>البداية وبعد 3 ريفيوهات</span></div>' +
      '<div class="table-wrap"><table class="t"><thead><tr><th>المرحلة</th><th>السعر</th><th>ليه</th></tr></thead><tbody>' +
      '<tr><td>أول 3 مشاريع</td><td>15 لـ 20 دولار/ساعة أو 80 لـ 150 دولار للمشروع الصغير</td><td>الهدف ريفيو مش فلوس</td></tr>' +
      '<tr><td>بعد 3 ريفيوهات</td><td>30 لـ 45 دولار/ساعة، و250 دولار وأكثر للمشروع</td><td>بقيت عندك إثبات</td></tr>' +
      '<tr><td>متابعة شهرية</td><td>30 لـ 100 دولار للعميل</td><td>مراقبة وتعديلات</td></tr>' +
      '</tbody></table></div><div class="callout">تقديري، من نفس مصادر الأسعار في تاب النظام.</div></div></div>';
  }

  /* ---------- مشاريعي ---------- */
  var TOOLS = ['n8n', 'ChatGPT', 'Claude', 'Google Sheets', 'Airtable', 'WhatsApp', 'Telegram', 'Webhook', 'API'];
  var STATUS = [['wip', 'لسه شغال'], ['done', 'خلص'], ['ready', 'جاهز للعرض']];
  var pQuery = '', pStatus = 'all', pTool = '';
  var prefill = null;
  function statusLabel(k) { var s = STATUS.filter(function (x) { return x[0] === k; })[0]; return s ? s[1] : 'لسه شغال'; }

  function projListHTML() {
    var list = (S.projects || []).slice();
    var shown = list.filter(function (p) {
      if (pStatus !== 'all' && p.status !== pStatus) return false;
      if (pTool && (p.tools || []).indexOf(pTool) < 0) return false;
      if (pQuery) {
        var hay = [p.name, p.problem, p.did, p.notes, (p.tools || []).join(' ')].join(' ').toLowerCase();
        if (hay.indexOf(pQuery.toLowerCase()) < 0) return false;
      }
      return true;
    });
    if (!shown.length) return list.length
      ? '<div class="empty"><b>مفيش مشاريع بالفلتر ده</b>غيّر البحث أو الفلتر، أو ابدأ مشروع جديد من الفورم فوق.</div>'
      : '<div class="empty"><b>لسه مفيش مشاريع</b>أول مشروع تكتبه من الفورم فوق، وبعد شهور هتلاقيه بالبحث. ولو خلصت يوم من صفحة "النهارده"، زرار "حوّل شغل النهارده لمشروع" بيملا الفورم لوحده.</div>';
    return shown.map(function (p) {
      var ready = p.status === 'ready';
      return '<div class="pcard' + (ready ? ' is-ready' : '') + '">' +
        '<div class="pcard-top"><b>' + esc(p.name) + '</b><span class="pbadge s-' + esc(p.status || 'wip') + '">' + statusLabel(p.status) + '</span></div>' +
        (p.problem ? '<p class="p small">' + esc(p.problem) + '</p>' : '') +
        '<div class="pchips">' + (p.tools || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') +
        (p.minutes ? '<span>' + fmtDur(Number(p.minutes)) + '</span>' : '') +
        (p.day ? '<span>يوم ' + p.day + '</span>' : '') + '</div>' +
        (p.did ? '<p class="p small">' + esc(p.did) + '</p>' : '') +
        (p.notes ? '<p class="p small pc-note">' + esc(p.notes) + '</p>' : '') +
        (p.link ? '<a class="btn-open" href="' + esc(p.link) + '" target="_blank" rel="noreferrer">افتح اللينك</a>' : '') +
        '<div class="pacts">' +
        '<button type="button" class="mini-btn' + (ready ? ' is-on' : '') + '" data-act="pstatus" data-id="' + p.id + '" data-v="ready">' + (ready ? 'جاهز للعرض ✓' : 'علّمه جاهز للعرض') + '</button>' +
        '<button type="button" class="mini-btn" data-act="pstatus" data-id="' + p.id + '" data-v="wip">لسه شغال</button>' +
        '<button type="button" class="mini-btn" data-act="pstatus" data-id="' + p.id + '" data-v="done">خلص</button>' +
        '<button type="button" class="mini-btn danger" data-act="pdel" data-id="' + p.id + '">امسح</button>' +
        '</div></div>';
    }).join('');
  }

  function viewProjects() {
    var list = (S.projects || []);
    var ready = list.filter(function (p) { return p.status === 'ready'; }).length;
    var mins = list.reduce(function (s, p) { return s + (Number(p.minutes) || 0); }, 0);
    var pre = prefill || {};
    var tools = pre.tools || [];
    return '<div class="sec"><div class="sec-head"><h2>مشاريعي</h2><span>' + list.length + ' مشروع · ' + ready + ' جاهز للعرض</span></div>' +
      '<section class="hero"><div><div class="hero-kicker">دفتر المشاريع</div>' +
      '<h2 class="hero-title">' + list.length + '</h2>' +
      '<div class="hero-sub">' + fmtDur(mins) + ' شغل متسجل · ' + ready + ' جاهز توريه لعميل</div>' +
      '<div class="hero-state">كل مشروع بتعمله يتسجل هنا، وبعد شهور تلاقي "المشروع اللي عملته في الفواتير" بالبحث</div></div></section>' +
      '<div class="card"><div class="card-head"><b>مشروع جديد</b><span>املأ اللي تعرفه وكمّل بعدين</span></div>' +
      '<div class="pform">' +
      '<label>اسم المشروع<input id="pf-name" type="text" value="' + esc(pre.name || '') + '" placeholder="مثال: ليدز الواتساب على الشيت"></label>' +
      '<label>المشكلة اللي بيحلها في سطر<input id="pf-problem" type="text" value="' + esc(pre.problem || '') + '" placeholder="الليدز كانت بتتكتب بإيد في الشيت وبتتنسى"></label>' +
      '<label>عملت إيه بالظبط<textarea id="pf-did" rows="3" placeholder="الفورم بيبعت على webhook، n8n بيسجل الصف، وبيتبعت تنبيه تليجرام">' + esc(pre.did || '') + '</textarea></label>' +
      '<div class="pf-row"><label>الوقت (بالدقايق)<input id="pf-minutes" type="number" min="0" step="5" value="' + esc(pre.minutes || '') + '"></label>' +
      '<label>لينك أو صورة<input id="pf-link" type="text" value="' + esc(pre.link || '') + '" placeholder="https://"></label></div>' +
      '<div class="pf-tools">' + TOOLS.map(function (t) {
        return '<button type="button" class="tchip' + (tools.indexOf(t) >= 0 ? ' is-on' : '') + '" data-act="ptool" data-id="' + esc(t) + '">' + esc(t) + '</button>';
      }).join('') + '</div>' +
      '<label>ملاحظات<textarea id="pf-notes" rows="2" placeholder="إيه اللي اتكسر، وإيه اللي هتعمله تاني">' + esc(pre.notes || '') + '</textarea></label>' +
      '<div class="pf-row"><label>الحالة<select id="pf-status">' + STATUS.map(function (s) { return '<option value="' + s[0] + '"' + ((pre.status || 'wip') === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></label>' +
      '<div class="pf-save"><button type="button" class="big-tick" data-act="psave">احفظ المشروع</button></div></div>' +
      '</div></div>' +
      '<div class="card"><div class="card-head"><b>دوّر في مشاريعك</b><span>' + list.length + ' مشروع</span></div>' +
      '<input id="pq" class="psearch" type="text" value="' + esc(pQuery) + '" data-act="pq" placeholder="اكتب كلمة: فواتير، واتساب، عيادة...">' +
      '<div class="pf-tools" style="margin-top:10px">' +
      '<button type="button" class="tchip' + (pStatus === 'all' ? ' is-on' : '') + '" data-act="pfilter" data-id="all">الكل</button>' +
      STATUS.map(function (s) { return '<button type="button" class="tchip' + (pStatus === s[0] ? ' is-on' : '') + '" data-act="pfilter" data-id="' + s[0] + '">' + s[1] + '</button>'; }).join('') +
      '</div><div class="pf-tools" style="margin-top:8px">' +
      '<button type="button" class="tchip' + (pTool === '' ? ' is-on' : '') + '" data-act="ptoolfilter" data-id="">كل الأدوات</button>' +
      TOOLS.map(function (t) { return '<button type="button" class="tchip' + (pTool === t ? ' is-on' : '') + '" data-act="ptoolfilter" data-id="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') +
      '</div><div id="plist" style="margin-top:12px">' + projListHTML() + '</div></div></div>';
  }

  /* ---------- router ---------- */
  var TABS = { today: A.viewToday, plan: A.viewPlan, work: viewWork, course: viewCourse, projects: viewProjects, upwork: viewUpwork, system: viewSystem };
  var view = document.getElementById('view');

  function head() {
    var el = document.getElementById('head-stats');
    if (!el) return;
    el.innerHTML = '<div class="site-stat"><b>' + A.finishedDays() + '/30</b><span>يوم</span></div>' +
      '<div class="site-stat"><b>' + A.doneCount() + '</b><span>فيديو</span></div>' +
      '<div class="site-stat"><b>' + (A.streak() || 0) + '</b><span>أيام ورا بعض</span></div>';
  }
  function render(tab, keepScroll) {
    var y = window.scrollY;
    view.innerHTML = (TABS[tab] || TABS.today)();
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-tab') === tab);
    });
    head();
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    scheduleToday();
  }
  function currentTab() { var h = (location.hash || '').replace('#', ''); return TABS[h] ? h : 'today'; }

  document.addEventListener('click', function (e) {
    var tabBtn = e.target.closest('.tab');
    if (tabBtn) { var t = tabBtn.getAttribute('data-tab'); if (location.hash !== '#' + t) location.hash = t; else render(t); return; }
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-act'), id = btn.getAttribute('data-id');
    if (act === 'les') { A.toggleLesson(id); render(currentTab(), true); }
    else if (act === 'copytitle') copy(PROFILE_TITLE, btn);
    else if (act === 'copyoverview') copy(PROFILE_OVERVIEW, btn);
    else if (act === 'pfromday') {
      var dd = days.filter(function (x) { return String(x.n) === String(id); })[0];
      prefill = { day: Number(id), name: 'مشروع يوم ' + id + (dd && dd.lessons[0] && byId[dd.lessons[0]] ? ' — ' + byId[dd.lessons[0]].t : ''), tools: ['n8n', 'ChatGPT'], minutes: dd ? dd.total : 0, status: 'wip', problem: '', did: '', notes: '', link: '' };
      if (currentTab() === 'projects') render('projects'); else location.hash = '#projects';
    }
    else if (act === 'ptool') { btn.classList.toggle('is-on'); }
    else if (act === 'pfilter') { pStatus = id; render('projects', true); }
    else if (act === 'ptoolfilter') { pTool = id; render('projects', true); }
    else if (act === 'pstatus') { A.setProject(id, { status: btn.getAttribute('data-v') }); render('projects', true); }
    else if (act === 'pdel') { A.delProject(id); render('projects', true); }
    else if (act === 'psave') {
      var g = function (k) { var el = document.getElementById(k); return el ? el.value : ''; };
      var pname = g('pf-name').trim();
      if (!pname) { btn.textContent = 'اكتب اسم المشروع الأول'; return; }
      var ptools = [];
      Array.prototype.forEach.call(document.querySelectorAll('.pform .tchip.is-on'), function (b) { ptools.push(b.getAttribute('data-id')); });
      A.addProject({
        name: pname, problem: g('pf-problem'), did: g('pf-did'),
        minutes: Number(g('pf-minutes')) || 0, link: g('pf-link'), notes: g('pf-notes'),
        status: g('pf-status') || 'wip', tools: ptools, day: (prefill && prefill.day) || 0
      });
      prefill = null;
      render('projects', true);
    }
    else if (act === 'day') { A.toggleDay(days.filter(function (d) { return String(d.n) === String(id); })[0]); render(currentTab(), true); }
    else if (act === 'up') { A.toggleUp(id); render(currentTab(), true); }
    else if (act === 'check') { A.toggleCheck(id); render(currentTab(), true); }
    else if (act === 'copyproposal') copy(PROPOSAL, btn);
    else if (act === 'copywork') copy(window.__workExport || '', btn);
    else if (act === 'notify') {
      if (!('Notification' in window)) { btn.textContent = 'المتصفح ده مش بيدعم التنبيهات'; return; }
      Notification.requestPermission().then(function (p) {
        if (p === 'granted') { btn.textContent = 'التنبيهات اتفعّلت ✓'; scheduleToday(); }
        else btn.textContent = 'محتاج تسمح بالتنبيهات من إعدادات المتصفح';
      });
    }
  });

  document.addEventListener('input', function (e) {
    var el = e.target, act = el.getAttribute && el.getAttribute('data-act');
    if (!act) return;
    var id = el.getAttribute('data-id');
    if (act === 'note') A.setNote(id, el.value);
    else if (act === 'pq') {
      pQuery = el.value;
      var box = document.getElementById('plist');
      if (box) box.innerHTML = projListHTML();
    }
    else if (act === 'dnote') A.setDayNote(id, el.value);
    else if (act === 'work') A.setWork(id, el.value);
  });

  window.addEventListener('hashchange', function () { render(currentTab()); });

  if (/[?&]print/.test(location.search)) {
    document.body.classList.add('is-print');
    var cover = '<div class="sec"><div class="sec-head"><h2>خطة 30 يوم: من الصفر لأول شغلانة</h2><span>12 ديسمبر 2026 → 10 يناير 2027</span></div>' +
      '<p class="p">30 يوم، 106 فيديو من بلاي ليست الشامي وبلاي ليست كريم نبيل بالترتيب. كل يوم 3 قعدات، وجوّه كل قعدة جولات: 25 دقيقة تركيز وبعدها 5 دقايق نفس قصير. ورا كل جولة فيديو جولة تنفيذ بإيدك. وقت المذاكرة والتطبيق بين ساعتين وربع و4 ساعات و40 دقيقة في اليوم حسب حجم فيديوهاته، وساعة Upwork ثابتة. كل يوم مكتوب بالساعة: الصلاة، النوم، الأكل، القعدات، الراحات، والوقت الحر. الأوقات كلها بنظام 12 ساعة (ص/م).</p>' +
      '<div class="facts"><div><span>الفيديوهات</span><b>106 درس · 44 ساعة</b></div>' +
      '<div><span>الشغل التقني</span><b>حوالي 44 ساعة فيديو في 30 يوم</b></div>' +
      '<div><span>Upwork</span><b>11 فيديو · ساعة يوميًا</b></div>' +
      '<div><span>الصلاة</span><b>كفر الزيات · الهيئة المصرية العامة للمساحة</b></div>' +
      '<div><span>الراحة</span><b>10 دقايق من غير موبايل بعد كل قعدة · نص ساعة موبايل 10:05 م</b></div></div>' +
      '<div class="callout"><b>إزاي تقرا الجدول</b>كل يوم فيه تلات قعدات: صبح، وبعد الغدا، وبعد العصر. كل فيديو مكتوب جنبه مدته والوقت اللي هتتفرج فيه، والسطر اللي تحته هو اللي المفروض تطلع بيه. بعد كل فيديو فيه "نفس قصير" دقيقتين، وبعد كل قعدة "آخر سطر قبل ما تقوم".</div>' +
      '<div class="facts"><div><span>الدائرة البرتقالية</span><b>قعدة شغل</b></div>' +
      '<div><span>الدائرة الخضرا</span><b>صلاة أو راحة من غير موبايل</b></div>' +
      '<div><span>الدائرة البنفسجي</span><b>وقت الموبايل</b></div>' +
      '<div><span>الدائرة الرمادي</span><b>نوم أو أكل أو آخر سطر قبل ما تقوم</b></div></div>' +
      '<div class="table-wrap"><table class="t"><thead><tr><th>الأسبوع</th><th>الأيام</th><th>الفيديوهات</th><th>الشغل التقني</th><th>المحتوى</th></tr></thead><tbody>' +
      [[0, 7, 'الأساسيات: n8n، الـ nodes، أول workflow'], [7, 14, 'APIs، JSON، الويب هوكس، وقواعد البيانات'],
       [14, 21, 'AI Agents، الأدوات، والذاكرة'], [21, 28, 'بلاي ليست ٢: مشاريع كاملة مع كريم نبيل'],
       [28, 30, 'المراجعة، البروفايل، وأول عروض Upwork']].map(function (w) {
        var seg = days.slice(w[0], w[1]);
        var mins = seg.reduce(function (a, d) { return a + d.total + d.review; }, 0);
        return '<tr><td>' + seg[0].n + ' – ' + seg[seg.length - 1].n + '</td><td>' + seg.length + ' يوم</td><td>' +
          seg.reduce(function (a, d) { return a + d.lessons.length; }, 0) + '</td><td>' + fmtDur(mins) + '</td><td>' + w[2] + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<ol class="steps"><li>امشي بالترتيب: بلاي ليست الشامي كاملة الأول، وبعدين كريم نبيل. متقفزش فيديو.</li>' +
      '<li>كل فيديو: اتفرج، وبعدها نفّذ بإيدك في n8n. المدة المكتوبة جنبه وقت المشاهدة بس، والتنفيذ مش بيتقاس بالدقايق: اعمله على مهلك بعد الفيديو أو في قعدة Upwork.</li>' +
      '<li>الموبايل بره الأوضة وقت القعدة. راحة 10 دقايق بعد كل قعدة، ونص ساعة موبايل 10:05 م.</li>' +
      '<li>ساعة Upwork بعد قعدة آخر اليوم: أول 6 أيام كورس، وبعدها بروفايل و5 عروض يوميًا.</li></ol></div>';
    view.innerHTML = cover + '<div class="page-break"></div>' + A.viewPlan() + viewCourse() + viewWork() + viewUpwork() + viewSystem();
    Array.prototype.forEach.call(view.querySelectorAll('details'), function (d) { d.open = true; });
    head();
    return;
  }

  render(currentTab());
  head();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
