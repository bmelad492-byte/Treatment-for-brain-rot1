// ===== PAGE ROUTING =====
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + id);
  if (navEl) navEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(initAnimations, 100);
  if (id === 'harms') animateProgressBars();
  if (id === 'quiz') initQuiz();
  if (id === 'treatment') initChallenges();
  if (id === 'journey') initJourney();
  if (id === 'contact') loadCounter();
}

// ===== THEME TOGGLE =====
const themeBtn = document.getElementById('themeToggle');
let isDark = true;
themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

// ===== MOBILE NAV =====
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});
function closeMobileNav() { document.getElementById('mobileNav').classList.remove('open'); }

// ===== SCROLL ANIMATIONS =====
function initAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ===== PROGRESS BARS =====
function animateProgressBars() {
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(bar => {
      const w = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => { bar.style.width = w; }, 100);
    });
  }, 200);
}

// ===== QUIZ =====
const quizData = [
  { q: 'كم ساعة تقضي يومياً على السوشيال ميديا أو التطبيقات؟', opts: ['أقل من ساعة','1-2 ساعة','3-4 ساعات','أكثر من 4 ساعات'], scores: [0,1,2,3] },
  { q: 'هل تفتح هاتفك مباشرة بعد الاستيقاظ من النوم؟', opts: ['لا أبداً','أحياناً','في الغالب','دائماً أول شيء'], scores: [0,1,2,3] },
  { q: 'هل تجد صعوبة في إكمال مهمة تتطلب تركيزاً لأكثر من 20 دقيقة؟', opts: ['لا إطلاقاً','أحياناً','في الغالب','لا أستطيع أبداً'], scores: [0,1,2,3] },
  { q: 'هل تتحقق من هاتفك أثناء المحادثات مع الآخرين؟', opts: ['لا أبداً','نادراً','أحياناً','باستمرار'], scores: [0,1,2,3] },
  { q: 'هل تنام متأخراً بسبب تمرير السوشيال ميديا؟', opts: ['لا أبداً','أسبوعياً أحياناً','معظم الأيام','كل ليلة'], scores: [0,1,2,3] },
  { q: 'هل تشعر بالقلق أو الانزعاج عندما يكون هاتفك بعيداً أو باتري فارغ؟', opts: ['لا إطلاقاً','بشكل طفيف','قلق واضح','قلق شديد جداً'], scores: [0,1,2,3] },
  { q: 'هل تجد المحتوى الطويل (مقالات، كتب، أفلام) مملاً ولا تكمله؟', opts: ['لا، أستمتع به','أحياناً','في الغالب','دائماً ومحبط'], scores: [0,1,2,3] },
  { q: 'هل وجدت نفسك تفتح تطبيقاً ثم تنسى لماذا فتحته؟', opts: ['لا أبداً','نادراً','أحياناً','يحدث كثيراً'], scores: [0,1,2,3] },
  { q: 'هل قارنت حياتك بحياة آخرين على السوشيال ميديا وشعرت بسوء؟', opts: ['لا أبداً','نادراً','أحياناً','باستمرار'], scores: [0,1,2,3] },
  { q: 'هل حاولت تقليل وقت شاشتك لكنك فشلت؟', opts: ['لم أحاول لأنني لا أحتاج','حاولت ونجحت','حاولت وفشلت','محاولات متعددة وفشل'], scores: [0,0,2,3] },
  { q: 'هل تستخدم التمرير كوسيلة للهروب من الملل أو التوتر؟', opts: ['لا أبداً','نادراً','أحياناً','باستمرار'], scores: [0,1,2,3] },
  { q: 'هل لاحظت أن ذاكرتك أو تركيزك تراجعا مؤخراً؟', opts: ['لا، تركيزي ممتاز','ربما قليلاً','نعم بشكل واضح','تراجع كبير جداً'], scores: [0,1,2,3] }
];

let currentQ = 0, answers = [], quizStarted = false;

function initQuiz() {
  if (quizStarted) return;
  quizStarted = true;
  currentQ = 0; answers = [];
  renderQuestion();
}

function renderQuestion() {
  const q = quizData[currentQ];
  document.getElementById('qNum').textContent = `سؤال ${currentQ + 1} من ${quizData.length}`;
  document.getElementById('qText').textContent = q.q;
  const pct = ((currentQ) / quizData.length) * 100;
  document.getElementById('quizProgress').style.width = pct + '%';
  const optDiv = document.getElementById('qOptions');
  optDiv.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'quiz-option' + (answers[currentQ] === i ? ' selected' : '');
    div.innerHTML = `<span style="width:28px;height:28px;border-radius:50%;border:2px solid var(--border2);display:flex;align-items:center;justify-content:center;font-size:0.8rem;flex-shrink:0;">${String.fromCharCode(0x0627 + i)}</span> ${opt}`;
    div.onclick = () => selectOption(i);
    optDiv.appendChild(div);
  });
  document.getElementById('prevBtn').style.display = currentQ > 0 ? 'inline-flex' : 'none';
  document.getElementById('nextBtn').textContent = currentQ === quizData.length - 1 ? 'عرض النتيجة 🎯' : 'التالي →';
}

function selectOption(i) {
  answers[currentQ] = i;
  document.querySelectorAll('.quiz-option').forEach((el, idx) => {
    el.classList.toggle('selected', idx === i);
  });
}

function quizNext() {
  if (answers[currentQ] === undefined) {
    alert('يرجى اختيار إجابة أولاً'); return;
  }
  if (currentQ < quizData.length - 1) {
    currentQ++; renderQuestion();
  } else { showResult(); }
}

function quizPrev() { if (currentQ > 0) { currentQ--; renderQuestion(); } }

function showResult() {
  const total = answers.reduce((sum, ans, i) => sum + quizData[i].scores[ans], 0);
  const max = quizData.length * 3;
  const pct = Math.round((total / max) * 100);
  document.getElementById('quizQuestions').style.display = 'none';
  const res = document.getElementById('quizResult');
  res.classList.add('show');
  document.getElementById('quizProgress').style.width = '100%';

  let emoji, title, desc, tips;
  if (pct < 25) {
    emoji = '🌟'; title = 'دماغك بخير!'; desc = 'استخدامك للتكنولوجيا في نطاق صحي. استمر في العادات الجيدة.';
    tips = '<strong>نصائح للمحافظة على صحتك:</strong><br>• استمر في عاداتك الجيدة<br>• شارك هذا الاختبار مع من يحتاجه<br>• احرص على التوازن الرقمي دائماً';
  } else if (pct < 50) {
    emoji = '⚠️'; title = 'تحذير مبكر'; desc = 'هناك بعض العلامات التي تستحق الانتباه قبل أن تتطور إلى إدمان حقيقي.';
    tips = '<strong>الخطوات المقترحة:</strong><br>• ضع حدوداً واضحة لوقت الشاشة<br>• جرب أسبوعاً بدون سوشيال ميديا<br>• ابدأ برنامج التعافي التدريجي';
  } else if (pct < 75) {
    emoji = '🚨'; title = 'إدمان رقمي متوسط'; desc = 'أنت تعاني من إدمان رقمي حقيقي يؤثر على حياتك. الخبر الجيد: التعافي ممكن جداً.';
    tips = '<strong>مطلوب منك الآن:</strong><br>• ابدأ برنامج التعافي فوراً<br>• احذف التطبيقات الأكثر إضاعة للوقت<br>• اطلب دعم شخص قريب منك';
  } else {
    emoji = '🆘'; title = 'إدمان رقمي شديد'; desc = 'حالتك تحتاج تدخلاً جاداً وفورياً. لكن مئات الآلاف تعافوا — وأنت ستتعافى أيضاً.';
    tips = '<strong>خطة الطوارئ:</strong><br>• احذف السوشيال ميديا الآن لمدة 30 يوماً<br>• تحدث مع معالج نفسي أو متخصص<br>• ابدأ رحلة التعافي المفصّلة فورياً';
  }

  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultScore').textContent = pct + '%';
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultDesc').textContent = desc;
  document.getElementById('resultPct').textContent = pct + '%';
  document.getElementById('resultTips').innerHTML = tips;
  const bar = document.getElementById('resultBar');
  bar.style.width = '0';
  setTimeout(() => { bar.style.width = pct + '%'; }, 300);
}

function resetQuiz() {
  quizStarted = false;
  currentQ = 0; answers = [];
  document.getElementById('quizQuestions').style.display = 'block';
  document.getElementById('quizResult').classList.remove('show');
  document.getElementById('quizProgress').style.width = '0';
  initQuiz();
}

// ===== CHALLENGES =====
const challengesData = [
  { day: 1, title: 'مراقبة ذاتية', desc: 'سجّل كم مرة فتحت الموبايل دون سبب واضح' },
  { day: 2, title: 'صباح بلا شاشة', desc: 'أول 30 دقيقة بعد الاستيقاظ بدون هاتف' },
  { day: 3, title: 'وجبة هادئة', desc: 'تناول وجبة واحدة دون النظر للهاتف أو التلفاز' },
  { day: 4, title: 'مشي طبيعي', desc: '20 دقيقة مشي في الخارج دون سماعات أو هاتف' },
  { day: 5, title: 'قراءة حقيقية', desc: 'اقرأ 10 صفحات من كتاب ورقي' },
  { day: 6, title: 'نوم مبكر', desc: 'أغلق الشاشات الساعة 10 مساءً والنوم قبل 11' },
  { day: 7, title: 'يوم كامل محدود', desc: 'سوشيال ميديا 30 دقيقة فقط لليوم كله' },
  { day: 8, title: 'هواية قديمة', desc: 'أحيِ هواية كنت تحبها قبل الإدمان' },
  { day: 9, title: 'محادثة حقيقية', desc: 'قضاء ساعة مع صديق أو فرد عائلة بدون هواتف' },
  { day: 10, title: 'إبداع يدوي', desc: 'ارسم أو اكتب أو اصنع شيئاً بيدك' },
  { day: 11, title: 'بومودورو', desc: 'أكمل 4 جلسات بومودورو (25د عمل + 5د راحة)' },
  { day: 12, title: 'تنظيف رقمي', desc: 'احذف التطبيقات التي لا تحتاجها فعلاً' },
  { day: 13, title: 'يوم بلا إشعارات', desc: 'أوقف جميع الإشعارات ليوم كامل' },
  { day: 14, title: 'أسبوعان 🎉', desc: 'أنت وصلت أسبوعين! احتفل بنفسك بشكل صحي' },
  { day: 15, title: 'تأمل 10 دقائق', desc: 'جرّب تأمل اليقظة الذهنية لأول مرة' },
  { day: 16, title: 'غرفة نوم نظيفة', desc: 'لا هاتف في غرفة النوم الليلة' },
  { day: 17, title: 'امتنان يومي', desc: 'اكتب 3 أشياء تشعر بالامتنان لها اليوم' },
  { day: 18, title: 'فيلم كامل', desc: 'شاهد فيلماً كاملاً بدون إيقاف أو تمرير' },
  { day: 19, title: 'طبخ جديد', desc: 'جرّب وصفة جديدة وركّز فيها بالكامل' },
  { day: 20, title: 'خطة مستقبلية', desc: 'اكتب 5 أهداف تريد تحقيقها بعد تعافيك' },
  { day: 21, title: '21 يوم 🏆', desc: 'أنت أكملت التحدي! أنت أقوى مما تظن' }
];

function initChallenges() {
  const grid = document.getElementById('challengesGrid');
  if (!grid || grid.children.length > 0) return;
  const done = JSON.parse(localStorage.getItem('challenges') || '[]');
  grid.innerHTML = '';
  challengesData.forEach(c => {
    const div = document.createElement('div');
    div.className = 'challenge-card' + (done.includes(c.day) ? ' done' : '');
    div.innerHTML = `<div class="day">اليوم ${c.day}</div><div class="title">${c.title}</div><div class="desc">${c.desc}</div><div class="check">${done.includes(c.day) ? '✅' : '⬜'}</div>`;
    div.onclick = () => toggleChallenge(c.day);
    grid.appendChild(div);
  });
}

function toggleChallenge(day) {
  const done = JSON.parse(localStorage.getItem('challenges') || '[]');
  const idx = done.indexOf(day);
  if (idx >= 0) done.splice(idx, 1); else done.push(day);
  localStorage.setItem('challenges', JSON.stringify(done));
  document.getElementById('challengesGrid').innerHTML = '';
  initChallenges();
}

// ===== JOURNEY =====
const affirmations = [
  'كل يوم صغير تقطعه يبني دماغاً أقوى.',
  'أنت تختار نفسك على الخوارزمية.',
  'التعافي ليس خطاً مستقيماً، والانتكاسة ليست نهاية.',
  'كل دقيقة تقاوم فيها الإدمان هي انتصار حقيقي.',
  'دماغك يتجدد كل يوم تمنحه فيه الراحة.',
  'الحياة الحقيقية أجمل بكثير من أي شاشة.',
  'أنت أقوى من أي خوارزمية صممت لإدمانك.',
  'التركيز مهارة — وكل مهارة تتحسن بالتدريب.',
  'ما تزرعه اليوم تحصده بعد 21 يوماً.',
  'من يتحكم في انتباهه يتحكم في حياته.'
];

const dailyTasksData = [
  'لا هاتف أول 30 دقيقة بعد الاستيقاظ ☀️',
  'اشرب كوباً من الماء الآن 💧',
  'تمرين بومودورو واحد على الأقل 🍅',
  'قراءة 5 صفحات من كتاب 📖',
  'تمرين جسدي لو 10 دقائق فقط 🏃',
  'اكتب ثلاثة أشياء تشكر عليها 🙏',
  'وجبة واحدة بدون شاشة 🍽️',
  'لا سوشيال ميديا بعد الساعة 10 مساءً 🌙',
  'تواصل مع شخص تحبه وجهاً لوجه أو بمكالمة 💬',
  'دوّن شعورك في يوميتك 📔'
];

function initJourney() {
  const days = parseInt(localStorage.getItem('journeyDays') || '0');
  document.getElementById('journeyDays').textContent = days;
  renderWeekGrid(days);
  const aff = affirmations[days % affirmations.length];
  document.getElementById('affirmationText').textContent = aff;
  renderDailyTasks();
}

function addJourneyDay() {
  let d = parseInt(localStorage.getItem('journeyDays') || '0');
  d++; localStorage.setItem('journeyDays', d);
  initJourney();
}

function resetJourney() {
  if (confirm('هل تريد إعادة البدء من اليوم صفر؟')) {
    localStorage.setItem('journeyDays', 0);
    localStorage.removeItem('dailyTasks');
    initJourney();
  }
}

function renderWeekGrid(days) {
  const grid = document.getElementById('weekGrid');
  grid.innerHTML = '';
  for (let i = 1; i <= 21; i++) {
    const div = document.createElement('div');
    div.className = 'day-dot' + (i < days ? ' completed' : '') + (i === days ? ' today' : '');
    div.innerHTML = `<span class="day-num">${i}</span><span class="day-icon">${i < days ? '✓' : i === days ? '📍' : ''}</span>`;
    grid.appendChild(div);
  }
}

function renderDailyTasks() {
  const container = document.getElementById('dailyTasks');
  const done = JSON.parse(localStorage.getItem('dailyTasks') || '[]');
  container.innerHTML = '';
  dailyTasksData.forEach((task, i) => {
    const div = document.createElement('div');
    div.className = 'task-item' + (done.includes(i) ? ' done' : '');
    div.innerHTML = `<div class="task-checkbox">${done.includes(i) ? '✓' : ''}</div><span class="task-text">${task}</span>`;
    div.onclick = () => toggleTask(i);
    container.appendChild(div);
  });
}

function toggleTask(i) {
  const done = JSON.parse(localStorage.getItem('dailyTasks') || '[]');
  const idx = done.indexOf(i);
  if (idx >= 0) done.splice(idx, 1); else done.push(i);
  localStorage.setItem('dailyTasks', JSON.stringify(done));
  renderDailyTasks();
}

function resetDailyTasks() {
  localStorage.removeItem('dailyTasks');
  renderDailyTasks();
}

// ===== COUNTER =====
function loadCounter() {
  const d = localStorage.getItem('counterDays') || '0';
  document.getElementById('counterDays').textContent = d;
}
function addCounterDay() {
  const d = parseInt(localStorage.getItem('counterDays') || '0') + 1;
  localStorage.setItem('counterDays', d);
  document.getElementById('counterDays').textContent = d;
}
function resetCounter() {
  if (confirm('هل تريد إعادة العداد؟')) {
    localStorage.setItem('counterDays', 0);
    document.getElementById('counterDays').textContent = 0;
  }
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  if (!name || !email) { alert('يرجى ملء الحقول المطلوبة'); return; }
  document.getElementById('contactSuccess').style.display = 'block';
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactMsg').value = '';
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  animateProgressBars();
});
