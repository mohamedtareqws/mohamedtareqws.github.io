/* =========================================================
   Mohamed Tarek — portfolio
   i18n, theme, 3D scene, interaction.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'mt-portfolio-prefs';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarsePointer = window.matchMedia('(hover: none)').matches;

  /* ---------------------------------------------------------
     Copy
     --------------------------------------------------------- */
  var COPY = {
    en: {
      'doc.title': 'Mohamed Tarek — Android product builder',
      'doc.desc': 'Mohamed Tarek Salah — Business Information Systems student in Cairo and Android product builder. Twelve apps shipped: Kotlin, Jetpack Compose, glass and depth.',
      'a11y.skip': 'Skip to content',
      'brand.name': 'Mohamed Tarek',
      'nav.about': 'About',
      'nav.capabilities': 'Skills',
      'nav.work': 'Work',
      'nav.studies': 'Studies',
      'nav.contact': 'Contact',

      'hero.eyebrow': 'Cairo, Egypt · open to work',
      'hero.name': 'Mohamed<br>Tarek',
      'hero.role': 'Business Information Systems student & Android product builder',
      'hero.lead': 'I turn ideas into finished Android apps: Kotlin and Jetpack Compose, a bias for glass, depth and motion, and an AI engineering team working beside me.',
      'hero.cta1': 'See the work',
      'hero.cta2': 'Get in touch',
      'hero.chip1': '12 apps shipped',
      'hero.chip2': 'Kotlin · Compose',
      'hero.chip3': 'Arabic · English',
      'hero.available': 'Available for internships',
      'hero.floatA': 'apps built end to end',
      'hero.floatB': 'Modern Academy, Cairo',

      'about.kicker': '01 — About',
      'about.title': "Business mind, builder's hands.",
      'about.p1': "I'm Mohamed, a Business Information Systems student at Modern Academy in Cairo. My days sit between two worlds: business — marketing, cost accounting, logistics — and software, where I build Android apps from the first sketch to the APK on my phone.",
      'about.p2': 'I work with a team of AI agents the way a small studio works with engineers. I set the direction, decide how the product should feel, review every build on my own phone, and keep iterating until it holds up. Twelve apps so far: notes, budgets, flashcards, a timetable, a real-estate tracker, a 3D tennis game, and PreviewX, which builds Android projects on GitHub Actions.',
      'about.p3': "The thread through all of it is taste — a calm surface, real depth, and nothing on screen that hasn't earned its place.",
      'about.fact1n': '12',
      'about.fact1l': 'Android apps designed, built and delivered',
      'about.fact2n': '2025',
      'about.fact2l': 'Studying Business Information Systems, Modern Academy',
      'about.fact3n': '2',
      'about.fact3l': 'Languages of the work: Arabic and English',

      'cap.kicker': '02 — What I do',
      'cap.title': 'Five things I bring to a product.',
      'cap1.title': 'Android engineering',
      'cap1.meta': 'Kotlin · Jetpack Compose · Material 3',
      'cap1.desc': 'Complete apps, not demos: local storage, notifications, full RTL Arabic, dark theming and updates that install over the previous version.',
      'cap2.title': 'Design systems & motion',
      'cap2.meta': 'Liquid glass · depth · rhythm',
      'cap2.desc': 'One visual language across a dozen apps: real glass and refraction, glow, a floating bar, and animation that explains rather than decorates.',
      'cap3.title': 'AI-assisted product work',
      'cap3.meta': 'Briefing · review · iteration',
      'cap3.desc': 'Directing a team of agents from spec to signed-off build, and keeping the judgement — what ships, what gets rejected — in my own hands.',
      'cap4.title': 'Business & marketing',
      'cap4.meta': 'Strategy · content · real estate',
      'cap4.desc': 'Trained in marketing strategy and content at Eventus; studying cost accounting, logistics, commercial law and operations.',
      'cap5.title': 'Web & 3D',
      'cap5.meta': 'three.js · WebGL · this page',
      'cap5.desc': 'Interactive 3D on the web that stays smooth on a mid-range phone, and degrades to something quiet when motion is off.',

      'work.kicker': '03 — Selected work',
      'work.title': 'Apps that live on a phone, not in a mockup.',
      'work.sub': 'Every one below was designed, built, installed and tested on a real device.',
      'w1.desc': 'Open a ZIP project on your phone, preview how it looks, and build its APK on GitHub Actions — no laptop in the loop.',
      'w2.desc': 'Notes and tasks with twenty block types — tables, code, countdowns, media — offline, in Arabic and English, with version history.',
      'w3.desc': 'English vocabulary that sticks: spaced repetition, pronunciation, typing quizzes, streaks and a weekly report.',
      'w4.desc': "A weekly timetable that knows today's lectures, counts down to the next one and nudges fifteen minutes before.",
      'w5.desc': "Enter what you have, log what you spend, and see what's left and how many days it has to last.",
      'w6.desc': 'Real-estate projects as picture cards: units, photos, notes, an installment calculator and a side-by-side comparison.',
      'w7.title': 'Personal Library',
      'w7.desc': 'An offline library for books and scans: PDF and image reader, folder scan, tags, series, favourites and backup.',
      'w8.title': 'Costa Tennis',
      'w8.desc': 'A 3D tennis game built on a padel engine: club, tour and elite levels, real shot types, portrait and landscape play.',
      'work.note': 'Also built: Lessa, My Task, Reminders, a voice studio and a padel world tour.',

      'study.kicker': '04 — Studies & experience',
      'study.title': 'Learning the business, building the software.',
      't1.title': 'Modern Academy in Cairo',
      't1.meta': 'Bachelor of Business Information Systems · English section',
      't1.desc': 'Coursework across marketing, cost accounting, production and operations, logistics and supply chain, commercial law and business English.',
      't2.title': 'Marketing trainee · Eventus',
      't2.meta': 'Marketing conference · digital content',
      't2.desc': "Produced and scripted promotional video for social channels and contributed to the content strategy behind a conference's reach.",
      't3.title': 'Certificate of Completion · Eventus',
      't3.meta': 'Marketing Strategy Course',
      't3.desc': 'A full strategy course, from positioning and audience to the content that carries it.',
      't4.year': '2026',
      't4.title': 'Independent app studio',
      't4.meta': 'Android · Kotlin · AI engineering team',
      't4.desc': 'Twelve apps taken from a sentence of an idea to an installed APK, each reviewed frame by frame on a phone.',

      'contact.kicker': '05 — Contact',
      'contact.title': "Let's build something worth keeping.",
      'contact.sub': 'Open to internships, freelance app work and anything that needs a product built properly. I answer email fastest.',
      'contact.email': 'Email',
      'contact.locationLabel': 'Based in',
      'contact.location': 'Cairo, Egypt',

      'footer.credit': 'Designed and built by Mohamed Tarek.',
      'footer.photo': 'Background photography from Pexels — free to use, credited with thanks.'
    },

    ar: {
      'doc.title': 'محمد طارق — باني تطبيقات أندرويد',
      'doc.desc': 'محمد طارق صلاح — طالب نظم معلومات إدارية في القاهرة وباني تطبيقات أندرويد. ١٢ تطبيق اتصمموا واتبنوا واتسلّموا: Kotlin وJetpack Compose وزجاج وعمق.',
      'a11y.skip': 'تخطَّ إلى المحتوى',
      'brand.name': 'محمد طارق',
      'nav.about': 'نبذة',
      'nav.capabilities': 'مهارات',
      'nav.work': 'أعمالي',
      'nav.studies': 'الدراسة',
      'nav.contact': 'تواصل',

      'hero.eyebrow': 'القاهرة، مصر · متاح للعمل',
      'hero.name': 'محمد<br>طارق',
      'hero.role': 'طالب نظم معلومات إدارية، وباني تطبيقات أندرويد',
      'hero.lead': 'أحوّل الأفكار إلى تطبيقات أندرويد كاملة: Kotlin وJetpack Compose، بذوق يميل للزجاج والعمق والحركة، وفريق هندسي من الذكاء الاصطناعي شغّال معايا.',
      'hero.cta1': 'شوف الشغل',
      'hero.cta2': 'تواصل معايا',
      'hero.chip1': '١٢ تطبيق',
      'hero.chip2': 'Kotlin · Compose',
      'hero.chip3': 'عربي · إنجليزي',
      'hero.available': 'متاح للتدريب',
      'hero.floatA': 'تطبيق كامل من الفكرة للتثبيت',
      'hero.floatB': 'الأكاديمية الحديثة، القاهرة',

      'about.kicker': '٠١ — نبذة',
      'about.title': 'عقل بيزنس، وإيد بتبني.',
      'about.p1': 'أنا محمد، طالب نظم معلومات إدارية في الأكاديمية الحديثة بالقاهرة. يومي بين عالمين: البيزنس — تسويق ومحاسبة تكاليف ولوجستيات — والبرمجيات، اللي ببني فيها تطبيقات أندرويد من أول فكرة لحد الـ APK اللي على تليفوني.',
      'about.p2': 'بشتغل مع فريق من وكلاء الذكاء الاصطناعي زي ما استوديو صغير بيشتغل مع مهندسين: أنا اللي أحدّد الاتجاه وأقرر المنتج يحسّس بإيه، وأراجع كل نسخة على تليفوني، وأفضل أعدّل لحد ما تطلع مظبوطة. ١٢ تطبيق لحد دلوقتي: ملاحظات، ميزانية، كلمات إنجليزي، جدول محاضرات، متابعة مشاريع عقارية، لعبة تنس ثلاثية الأبعاد، وPreviewX اللي بيبني مشاريع أندرويد على GitHub Actions.',
      'about.p3': 'الخيط اللي رابط كل ده هو الذوق: سطح هادي، عمق حقيقي، ومفيش حاجة على الشاشة من غير سبب.',
      'about.fact1n': '١٢',
      'about.fact1l': 'تطبيق أندرويد اتصمم واتبنى واتسلّم',
      'about.fact2n': '٢٠٢٥',
      'about.fact2l': 'بدرس نظم معلومات إدارية في الأكاديمية الحديثة',
      'about.fact3n': '٢',
      'about.fact3l': 'لغتين للشغل: عربي وإنجليزي',

      'cap.kicker': '٠٢ — بعمل إيه',
      'cap.title': 'خمس حاجات بضيفها لأي منتج.',
      'cap1.title': 'هندسة أندرويد',
      'cap1.meta': 'Kotlin · Jetpack Compose · Material 3',
      'cap1.desc': 'تطبيقات كاملة مش ديمو: تخزين محلي، إشعارات، دعم عربي كامل بالاتجاه الصحيح، ثيمات غامقة، وتحديثات بتتثبت فوق النسخة القديمة.',
      'cap2.title': 'أنظمة تصميم وحركة',
      'cap2.meta': 'زجاج سائل · عمق · إيقاع',
      'cap2.desc': 'لغة بصرية واحدة في كل تطبيقاتي: زجاج وانكسار حقيقي، إضاءة، شريط عائم، وحركة بتفسّر مش بتزيّن.',
      'cap3.title': 'شغل منتج بمساعدة الذكاء الاصطناعي',
      'cap3.meta': 'توجيه · مراجعة · تكرار',
      'cap3.desc': 'أدير فريق من الوكلاء من الفكرة للنسخة النهائية، والقرار — إيه اللي ينزل وإيه اللي يترفض — في إيدي.',
      'cap4.title': 'بيزنس وتسويق',
      'cap4.meta': 'استراتيجية · محتوى · عقارات',
      'cap4.desc': 'تدريب في استراتيجية التسويق وصناعة المحتوى في Eventus، ودراسة محاسبة التكاليف واللوجستيات وسلاسل الإمداد والقانون التجاري.',
      'cap5.title': 'ويب و3D',
      'cap5.meta': 'three.js · WebGL · الصفحة دي',
      'cap5.desc': '3D تفاعلي على الويب بيفضل سلس على موبايل متوسط، وبيتحوّل لحاجة هادية لما الحركة تتقفل.',

      'work.kicker': '٠٣ — أعمال مختارة',
      'work.title': 'تطبيقات عايشة على تليفون، مش على موك-أب.',
      'work.sub': 'كل واحد فيهم اتصمم واتبنى واتثبت واتجرب على جهاز حقيقي.',
      'w1.desc': 'تفتح مشروع ZIP على تليفونك، تشوف شكله، وتبني الـ APK على GitHub Actions — من غير لابتوب.',
      'w2.desc': 'ملاحظات ومهام بعشرين نوع بلوك — جداول، كود، عدّادات، ميديا — أوفلاين، عربي وإنجليزي، بتاريخ نسخ.',
      'w3.desc': 'كلمات إنجليزي بتثبت: تكرار متباعد، نطق، اختبارات كتابة، سلاسل يومية، وتقرير أسبوعي.',
      'w4.desc': 'جدول أسبوعي يعرف محاضرات النهاردة، وبيعدّ للمحاضرة الجاية، ويفكّرك قبلها بربع ساعة.',
      'w5.desc': 'تكتب معاك كام، وتسجّل اللي صرفته، وتشوف فاضل كام ويوم تكفي كام يوم.',
      'w6.desc': 'مشاريع عقارية في كروت بالصور: وحدات، ملاحظات، حاسبة أقساط، ومقارنة جنب لجنب.',
      'w7.title': 'المكتبة',
      'w7.desc': 'مكتبة أوفلاين للكتب والسكانات: قراءة PDF وصور، فحص فولدرات، تاجات، سلاسل، مفضلة، ونسخ احتياطي.',
      'w8.title': 'كوستا تنس',
      'w8.desc': 'لعبة تنس ثلاثية الأبعاد مبنية على محرك البادل: مستويات كلوب وتور وإيليت، ضربات حقيقية، وبالطول وبالعرض.',
      'work.note': 'كمان: لسّة، My Task، تطبيق التذكيرات، استوديو صوت، وCosta Padel.',

      'study.kicker': '٠٤ — دراسة وخبرة',
      'study.title': 'بتعلّم البيزنس، وببني السوفتوير.',
      't1.title': 'الأكاديمية الحديثة بالقاهرة',
      't1.meta': 'بكالوريوس نظم معلومات إدارية · القسم الإنجليزي',
      't1.desc': 'مواد في التسويق، محاسبة التكاليف، الإنتاج والعمليات، اللوجستيات وسلاسل الإمداد، القانون التجاري، والإنجليزي التجاري.',
      't2.title': 'متدرب تسويق · Eventus',
      't2.meta': 'مؤتمر تسويقي · محتوى رقمي',
      't2.desc': 'انتجت وكتبت فيديوهات ترويجية للسوشيال، وشاركت في استراتيجية المحتوى اللي وسّعت وصول المؤتمر.',
      't3.title': 'شهادة إتمام · Eventus',
      't3.meta': 'كورس استراتيجية التسويق',
      't3.desc': 'كورس كامل في الاستراتيجية، من تحديد المكانة والجمهور لحد المحتوى اللي بيوصلهم.',
      't4.year': '٢٠٢٦',
      't4.title': 'استوديو تطبيقات مستقل',
      't4.meta': 'أندرويد · Kotlin · فريق هندسي بالذكاء الاصطناعي',
      't4.desc': '١٢ تطبيق من جملة فكرة لحد APK متثبت، كل واحد فيهم اتراجع كادر بكادر على تليفون.',

      'contact.kicker': '٠٥ — تواصل',
      'contact.title': 'نبني حاجة تستاهل تفضل.',
      'contact.sub': 'متاح للتدريب، وشغل تطبيقات فريلانس، وأي حاجة محتاجة منتج يتبني صح. الإيميل أسرع طريقة.',
      'contact.email': 'الإيميل',
      'contact.locationLabel': 'موجود في',
      'contact.location': 'القاهرة، مصر',

      'footer.credit': 'تصميم وتنفيذ محمد طارق.',
      'footer.photo': 'خلفيات من Pexels — مجانية الاستخدام، وبشكر أصحابها.'
    }
  };

  /* ---------------------------------------------------------
     Preferences
     --------------------------------------------------------- */
  function readPrefs() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function writePrefs(p) {
    try { localStorage.setItem(STORE, JSON.stringify(p)); } catch (e) {}
  }

  var prefs = readPrefs();
  var qs = new URLSearchParams(location.search);
  var qLang = qs.get('lang');
  var qTheme = qs.get('theme');
  var lang = (qLang === 'ar' || qLang === 'en') ? qLang : (prefs.lang || ((navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en'));
  var theme = (qTheme === 'light' || qTheme === 'dark') ? qTheme : (prefs.theme || 'dark');

  var i18nNodes = [];
  document.querySelectorAll('[data-i18n]').forEach(function (el) { i18nNodes.push(el); });

  function applyLang(next, remember) {
    lang = next;
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
    var dict = COPY[next];
    i18nNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = dict[key];
      if (!val) return;
      if (val.indexOf('<') !== -1) el.innerHTML = val;
      else el.textContent = val;
    });
    document.title = dict['doc.title'];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict['doc.desc']);
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', dict['doc.title']);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', dict['doc.desc']);
    var lbl = document.getElementById('langLabel');
    if (lbl) lbl.textContent = next === 'ar' ? 'EN' : 'ع';
    var btn = document.getElementById('langBtn');
    if (btn) btn.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    if (remember) { prefs.lang = next; writePrefs(prefs); }
    if (window.__sceneLayout) window.__sceneLayout();
  }

  function applyTheme(next, remember) {
    theme = next;
    root.setAttribute('data-theme', next);
    var btn = document.getElementById('themeBtn');
    if (btn) btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    if (remember) { prefs.theme = next; writePrefs(prefs); }
    if (window.__sceneTheme) window.__sceneTheme(next);
  }

  /* ---------------------------------------------------------
     3D scene
     --------------------------------------------------------- */
  function buildScene() {
    var canvas = document.getElementById('scene');
    if (!canvas || typeof THREE === 'undefined') return;

    var mobile = window.matchMedia('(max-width: 860px)').matches;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas, alpha: true, antialias: !mobile, powerPreference: 'high-performance'
      });
    } catch (e) { canvas.style.display = 'none'; return; }
    if (!renderer || !renderer.getContext()) { canvas.style.display = 'none'; return; }

    renderer.setClearAlpha(0);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0, 8.4);

    var group = new THREE.Group();
    scene.add(group);

    /* --- core shell --- */
    var uniforms = {
      uTime: { value: 0 },
      uBase: { value: new THREE.Color('#17357f') },
      uRim: { value: new THREE.Color('#6fe3ff') },
      uAlpha: { value: 1 }
    };

    var vertexShader = [
      'uniform float uTime;',
      'varying vec3 vN; varying vec3 vV; varying float vN2;',
      'float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }',
      'float noise(vec3 p){',
      '  vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);',
      '  float n000 = hash(i); float n100 = hash(i+vec3(1.0,0.0,0.0));',
      '  float n010 = hash(i+vec3(0.0,1.0,0.0)); float n110 = hash(i+vec3(1.0,1.0,0.0));',
      '  float n001 = hash(i+vec3(0.0,0.0,1.0)); float n101 = hash(i+vec3(1.0,0.0,1.0));',
      '  float n011 = hash(i+vec3(0.0,1.0,1.0)); float n111 = hash(i+vec3(1.0,1.0,1.0));',
      '  return mix(mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y),',
      '             mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y), f.z);',
      '}',
      'void main(){',
      '  vec3 p = position;',
      '  float n = noise(p * 1.7 + uTime * 0.18);',
      '  p += normal * (n - 0.5) * 0.26;',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0);',
      '  vN = normalize(normalMatrix * normal);',
      '  vV = normalize(-mv.xyz);',
      '  vN2 = n;',
      '  gl_Position = projectionMatrix * mv;',
      '}'
    ].join('\n');

    var fragmentShader = [
      'uniform vec3 uBase; uniform vec3 uRim; uniform float uAlpha;',
      'varying vec3 vN; varying vec3 vV; varying float vN2;',
      'void main(){',
      '  float f = pow(1.0 - clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), 2.3);',
      '  vec3 col = mix(uBase, uRim, clamp(f + vN2 * 0.25, 0.0, 1.0));',
      '  float a = (0.05 + f * 0.66) * uAlpha;',
      '  gl_FragColor = vec4(col, a);',
      '}'
    ].join('\n');

    var coreGeo = new THREE.IcosahedronGeometry(1.52, mobile ? 2 : 3);
    var coreMat = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    var core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    /* --- wire cage --- */
    var wireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.98, 1));
    var wireMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#7fd8ff'), transparent: true, opacity: 0.13,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    var wire = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wire);

    /* --- orbit ring --- */
    var ringGeo = new THREE.TorusGeometry(2.6, 0.007, 6, mobile ? 90 : 150);
    var ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#8fe6ff'), transparent: true, opacity: 0.32,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    var ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.12;
    group.add(ring);

    /* --- satellites --- */
    var satellites = [];
    for (var s = 0; s < 2; s++) {
      var satGeo = new THREE.IcosahedronGeometry(s === 0 ? 0.16 : 0.11, 0);
      var satMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#a9ecff'), transparent: true, opacity: 0.75,
        blending: THREE.AdditiveBlending, depthWrite: false, wireframe: true
      });
      var sat = new THREE.Mesh(satGeo, satMat);
      satellites.push(sat);
      group.add(sat);
    }

    /* --- dust --- */
    var count = mobile ? 260 : 760;
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var r = 3.2 + Math.random() * 5.2;
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.6 - 1.5;
    }
    var dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var dustMat = new THREE.PointsMaterial({
      size: mobile ? 0.045 : 0.032, color: new THREE.Color('#b9e9ff'),
      transparent: true, opacity: 0.6, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true
    });
    var dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    /* --- halo --- */
    var haloCanvas = document.createElement('canvas');
    haloCanvas.width = haloCanvas.height = 256;
    var hctx = haloCanvas.getContext('2d');
    var grad = hctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(90,170,255,0.55)');
    grad.addColorStop(0.45, 'rgba(60,120,255,0.16)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    hctx.fillStyle = grad;
    hctx.fillRect(0, 0, 256, 256);
    var haloTex = new THREE.CanvasTexture(haloCanvas);
    var haloMat = new THREE.SpriteMaterial({
      map: haloTex, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    var halo = new THREE.Sprite(haloMat);
    halo.scale.set(9, 9, 1);
    halo.position.z = -1.4;
    group.add(halo);

    /* --- theme --- */
    function themeColors(name) {
      if (name === 'light') {
        coreMat.blending = THREE.NormalBlending;
        coreMat.needsUpdate = true;
        uniforms.uBase.value.set('#8ba6f5');
        uniforms.uRim.value.set('#1f5bff');
        wireMat.blending = THREE.NormalBlending;
        wireMat.color.set('#2f6bff');
        wireMat.opacity = 0.14;
        wireMat.needsUpdate = true;
        ringMat.blending = THREE.NormalBlending;
        ringMat.color.set('#1f5bff');
        ringMat.opacity = 0.22;
        ringMat.needsUpdate = true;
        dustMat.blending = THREE.NormalBlending;
        dustMat.color.set('#3f6bdb');
        dustMat.opacity = 0.45;
        dustMat.needsUpdate = true;
        haloMat.opacity = 0.35;
        satellites.forEach(function (m) { m.material.color.set('#2f6bff'); m.material.opacity = 0.55; m.material.blending = THREE.NormalBlending; m.material.needsUpdate = true; });
      } else {
        coreMat.blending = THREE.AdditiveBlending;
        coreMat.needsUpdate = true;
        uniforms.uBase.value.set('#17357f');
        uniforms.uRim.value.set('#6fe3ff');
        wireMat.blending = THREE.AdditiveBlending;
        wireMat.color.set('#7fd8ff');
        wireMat.opacity = 0.13;
        wireMat.needsUpdate = true;
        ringMat.blending = THREE.AdditiveBlending;
        ringMat.color.set('#8fe6ff');
        ringMat.opacity = 0.32;
        ringMat.needsUpdate = true;
        dustMat.blending = THREE.AdditiveBlending;
        dustMat.color.set('#b9e9ff');
        dustMat.opacity = 0.6;
        dustMat.needsUpdate = true;
        haloMat.opacity = 0.5;
        satellites.forEach(function (m) { m.material.color.set('#a9ecff'); m.material.opacity = 0.75; m.material.blending = THREE.AdditiveBlending; m.material.needsUpdate = true; });
      }
    }
    window.__sceneTheme = themeColors;

    /* --- layout --- */
    var base = { x: 0, y: 0, scale: 1 };
    function rtlX() { return document.documentElement.dir === 'rtl'; }
    function layout() {
      var w = window.innerWidth;
      var h = window.innerHeight;
      var mob = w < 860;
      var rtl = document.documentElement.dir === 'rtl';
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mob ? 1.5 : 1.8));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      base.x = mob ? 0 : (rtl ? -2.5 : 2.5);
      base.y = mob ? 1.45 : 0.22;
      base.scale = mob ? 0.62 : 0.95;
    }
    window.__sceneLayout = layout;
    layout();

    /* --- interaction --- */
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    if (!coarsePointer) {
      window.addEventListener('pointermove', function (e) {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
    }

    var scrollProgress = 0;
    var stopped = false;

    function sceneProgress() {
      if (typeof window.__sceneSlide === 'number') return Math.max(0, Math.min(1, window.__sceneSlide));
      return Math.min(1.05, window.scrollY / (window.innerHeight * 1.05));
    }

    function draw(time) {
      var sc = scrollProgress;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      group.rotation.y = time * 0.11 + pointer.x * 0.38;
      group.rotation.x = Math.sin(time * 0.17) * 0.1 + pointer.y * 0.22;
      group.position.x = base.x + pointer.x * 0.14 + sc * (rtlX() ? -0.7 : 0.7);
      group.position.y = base.y + Math.sin(time * 0.45) * 0.09 - sc * 1.15;
      group.scale.setScalar(base.scale * (1 - sc * 0.12));

      ring.rotation.z = time * 0.06;
      satellites[0].position.set(Math.cos(time * 0.5) * 2.75, Math.sin(time * 0.5) * 1.15, Math.sin(time * 0.5) * 0.9);
      satellites[1].position.set(Math.cos(-time * 0.34 + 2) * 2.2, Math.sin(-time * 0.34 + 2) * 1.5, Math.cos(-time * 0.34) * 0.7);

      dust.rotation.y = time * 0.014;
      dust.rotation.x = Math.sin(time * 0.05) * 0.05;

      /* the scene carries on down the deck: dimmer and further back, never gone */
      var fade = Math.max(0.34, 1 - sc * 0.62);
      uniforms.uTime.value = time;
      uniforms.uAlpha.value = fade;
      dustMat.opacity = (theme === 'light' ? 0.45 : 0.6) * fade;
      wireMat.opacity = (theme === 'light' ? 0.14 : 0.13) * fade;
      ringMat.opacity = (theme === 'light' ? 0.22 : 0.32) * fade;
      haloMat.opacity = (theme === 'light' ? 0.35 : 0.5) * fade;
      satellites.forEach(function (m) { m.material.opacity = (theme === 'light' ? 0.55 : 0.75) * fade; });
      group.visible = fade > 0.02;

      camera.position.x = pointer.x * 0.5 + sc * 0.5;
      camera.position.y = -pointer.y * 0.34 + sc * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    var start = performance.now();
    function loop(now) {
      if (document.hidden) { raf = null; return; }
      var time = (now - start) / 1000;
      if (scrollProgress > 1.02 && !document.documentElement.classList.contains('deck')) {
        if (!stopped) { stopped = true; draw(time); }
        raf = null;
        return;
      }
      stopped = false;
      draw(time);
      raf = requestAnimationFrame(loop);
    }
    var raf = null;

    function kick() {
      if (raf === null && !document.hidden) raf = requestAnimationFrame(loop);
    }

    window.addEventListener('scroll', function () {
      scrollProgress = sceneProgress();
      kick();
    }, { passive: true });

    document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });

    themeColors(theme);

    if (reducedMotion) {
      draw(0);
      canvas.classList.add('is-on');
      return;
    }

    canvas.classList.add('is-on');
    kick();
  }

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reducedMotion) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = parseFloat(el.dataset.delay || 0);
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

    nodes.forEach(function (n, i) {
      if (n.dataset.delay === undefined && n.parentElement) {
        var sibs = Array.prototype.filter.call(n.parentElement.children, function (c) { return c.classList && c.classList.contains('reveal'); });
        var idx = sibs.indexOf(n);
        if (idx > 0 && sibs.length < 8) n.dataset.delay = String(Math.min(idx, 5) * 70);
      }
      io.observe(n);
    });
  }

  /* ---------------------------------------------------------
     Tilt
     --------------------------------------------------------- */
  function initTilt() {
    if (reducedMotion || coarsePointer) return;
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var rafId = null;
      var target = { x: 0, y: 0 };
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        target.x = px - 0.5;
        target.y = py - 0.5;
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        if (rafId) return;
        rafId = requestAnimationFrame(function () {
          rafId = null;
          el.style.transform = 'perspective(900px) rotateY(' + (target.x * 7).toFixed(2) + 'deg) rotateX(' + (-target.y * 7).toFixed(2) + 'deg)';
        });
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     Dock reveal: hidden over the hero, fades in past it
     --------------------------------------------------------- */
  function initDockReveal() {
    var dock = document.querySelector('.dock');
    var hero = document.getElementById('hero');
    /* fail open: no dock, no hero, or no observer means the dock just stays visible */
    if (!dock || !hero || !('IntersectionObserver' in window)) return;
    if (window.scrollY < 40) root.classList.add('is-at-hero');
    var io = new IntersectionObserver(function (entries) {
      root.classList.toggle('is-at-hero', entries[0].isIntersecting);
    }, { rootMargin: '0px 0px -22% 0px', threshold: 0 });
    io.observe(hero);
  }

  /* ---------------------------------------------------------
     Nav state + progress + parallax
     --------------------------------------------------------- */
  function initScrollUI() {
    var bar = document.getElementById('progressBar');
    var photo = document.querySelector('.backdrop__photo');
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a, .dock a'));

    function onScroll() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0).toFixed(2) + '%';
      if (photo && !reducedMotion) photo.style.setProperty('--par', (y * 0.12).toFixed(1) + 'px');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          links.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------------------------------------------------------
     Deck: one section per screen, advanced like a slide deck
     --------------------------------------------------------- */
  function initDeck() {
    if (reducedMotion) return;                                    /* plain sections, no snapping */
    var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
    if (sections.length < 2) return;
    if (!('IntersectionObserver' in window)) return;              /* fail open: plain scroll */
    if (!(window.CSS && CSS.supports && CSS.supports('scroll-snap-type', 'y mandatory'))) return;

    try {
      sections.forEach(function (s, i) {
        s.classList.add('slide');
        if (i === 0) s.classList.add('slide--hero');
      });

      var current = 0;
      var dots = null;
      var buttons = [];

      function go(i, smooth) {
        i = Math.max(0, Math.min(sections.length - 1, i));
        sections[i].scrollIntoView({ behavior: smooth === false ? 'auto' : 'smooth', block: 'start' });
      }

      function setActive(i) {
        current = i;
        sections.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
        buttons.forEach(function (b, n) {
          b.classList.toggle('is-active', n === i);
          if (n === i) b.setAttribute('aria-current', 'true');
          else b.removeAttribute('aria-current');
        });
        counterNow.textContent = String(i + 1);
        window.__sceneSlide = sections.length > 1 ? i / (sections.length - 1) : 0;
      }

      /* indicator */
      dots = document.createElement('nav');
      dots.className = 'deck-dots';
      dots.setAttribute('aria-label', 'Sections');
      sections.forEach(function (s, i) {
        var b = document.createElement('button');
        b.type = 'button';
        var label = s.querySelector('h1, h2');
        b.setAttribute('aria-label', (label ? label.textContent : 'Section ' + (i + 1)).replace(/\s+/g, ' ').trim());
        b.addEventListener('click', function () { go(i); });
        dots.appendChild(b);
        buttons.push(b);
      });
      document.body.appendChild(dots);

      /* phone: a compact counter instead of the rail */
      var counter = document.createElement('div');
      counter.className = 'deck-count';
      counter.setAttribute('aria-hidden', 'true');
      var counterNow = document.createElement('b');
      counter.appendChild(counterNow);
      counter.appendChild(document.createTextNode(' / ' + sections.length));
      document.body.appendChild(counter);

      /* which slide is on screen */
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var i = sections.indexOf(entry.target);
          if (i >= 0 && i !== current) setActive(i);
        });
      }, { threshold: 0.55 });
      sections.forEach(function (s) { io.observe(s); });

      /* in-page links (dock, top nav, hero buttons, dots) jump to a slide */
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;
        var i = sections.indexOf(document.getElementById(a.getAttribute('href').slice(1)));
        if (i < 0) return;
        e.preventDefault();
        go(i);
      });

      /* keyboard: scroll inside a long slide first, then advance */
      function innerRoom(slide, dir) {
        if (!slide) return 0;
        return dir > 0
          ? slide.scrollHeight - slide.clientHeight - slide.scrollTop
          : slide.scrollTop;
      }
      document.addEventListener('keydown', function (e) {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        var t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        var slide = sections[current];
        var k = e.key;
        if (k === 'ArrowDown' || k === 'PageDown') {
          e.preventDefault();
          if (innerRoom(slide, 1) > 4) slide.scrollBy({ top: slide.clientHeight * 0.82, behavior: 'smooth' });
          else go(current + 1);
        } else if (k === 'ArrowUp' || k === 'PageUp') {
          e.preventDefault();
          if (innerRoom(slide, -1) > 4) slide.scrollBy({ top: -slide.clientHeight * 0.82, behavior: 'smooth' });
          else go(current - 1);
        } else if (k === 'Home') {
          e.preventDefault(); go(0);
        } else if (k === 'End') {
          e.preventDefault(); go(sections.length - 1);
        }
      });

      setActive(0);
      root.classList.add('deck', 'js-anim');

      /* watchdog: if nothing ever became active, drop back to a plain page */
      setTimeout(function () {
        if (!document.querySelector('.slide.is-active')) {
          root.classList.remove('deck', 'js-anim');
        }
      }, 2000);
    } catch (err) {
      root.classList.remove('deck', 'js-anim');
    }
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  function boot() {
    document.documentElement.classList.remove('no-js');
    document.documentElement.classList.add('js');
    applyLang(lang, false);
    applyTheme(theme, false);

    document.getElementById('langBtn').addEventListener('click', function () {
      applyLang(lang === 'ar' ? 'en' : 'ar', true);
    });
    document.getElementById('themeBtn').addEventListener('click', function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark', true);
    });

    var y = document.getElementById('year');
    if (y) y.textContent = String(new Date().getFullYear());

    initReveal();
    initTilt();
    initScrollUI();
    initDeck();
    initDockReveal();
    buildScene();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
