(function () {
  'use strict';
  var P = window.PROJECTS || [], STILLS = window.AI_STILLS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var SVG = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1l10 6-10 6z"/></svg>';

  var T = {
    en: {
      sbE: "Branded micro-drama · In-car placement · Li Auto",
      sbH1: "The Superstar",
      sbH2: "in My Back Seat",
      sbTag: "He asked for twenty minutes. Then he vanished.",
      sbP: "A fifteen-episode vertical thriller set in Riyadh, built around the Li L9. A pop star asks his driver to switch off the tracking, then disappears, and every clue she needs to clear her name is hidden in the car.",
      sbLive: "tracking off",
      sbTo: "to showtime · Riyadh Season",
      sbW: "Watch the episodes",
      sbCase: "Full case and brand deck",
      sbNote: "Spec branded series, pitched by THREE59 to Li Auto. Not a commissioned campaign.",
      tdNew: "New",
      tdE: "Branded micro-drama · Product placement",
      tdH: "Ten Thousand Drinks to Revenge",
      tdTag: "Framed in one hour. Thirty days to pour her way back.",
      tdP: "A ten-episode vertical drama set in Dubai, written so the brand drives the plot instead of interrupting it. Every can of Mai Dubai that Lucía opens drops a ring-pull in the jar, and the jar is the countdown.",
      tdJar: "ring-pulls in the jar · target 10,000",
      tdW1: "Watch episode 1",
      tdW2: "Episode 2",
      tdCase: "Full case and brand deck",
      tdNote: "Spec branded series. Mai Dubai is the example brand, not a commissioned campaign.",
      navServices: "Services",
      navPress: "Press",
      prE: "In the press",
      prH: "Featured in Campaign Middle East and Ads of the World",
      prP: "Three of the campaigns I produced, as the trade press and the Clio Network's archive covered them.",
      pr1D: "28 Nov 2025",
      pr1H: "Doux Chicken's AI-powered campaign in Saudi Arabia",
      pr2D: "Aug 2024",
      pr2H: "Skechers Back to school, shown on screens across the UAE and Saudi Arabia",
      pr3D: "Nov 2024",
      pr3H: "Treva's She Knows Best, a song in the Najdi dialect",
      prGo: "Read the feature",
      svH: "I also build what sits behind the films",
      svP: "The teams and systems that get work delivered on time, and the proposals that win it in the first place.",
      f1E: "For agencies and production houses",
      f1H: "Production teams and traffic systems",
      f1P: "I set up video production departments for advertising agencies and production houses: who does what, how a brief travels from the first call to the final master, and how each job is priced, tracked and checked. At the centre is a traffic system the whole team works from.",
      f1L1: "Seven stages from brief to archive, with three quality gates",
      f1L2: "One live tracker for every job, owner, deadline and piece of kit",
      f1L3: "Budgets built before the idea is sold, in lean, hybrid and full versions",
      f1L4: "A scored vendor bench, coded equipment and a skills matrix for training",
      f1N: "Production Desk is the app I built to run it. Managers assign the work, the team accepts and delivers stage by stage, and every closed job feeds a performance score.",
      f1B1: "Try the Production Desk demo",
      f1B2: "Read the department proposal",
      f2E: "For brands and agencies",
      f2H: "Creative proposals that sell the idea",
      f2P: "A good idea still has to be bought. I write and design the proposal that sells it, so a brand can see the film before a single shoot day is booked.",
      f2L1: "The insight, the idea and the script, chapter by chapter",
      f2L2: "AI key visuals made with the real product, cast and locations",
      f2L3: "Looks, wardrobe, camera and light, set out for the client",
      f2L4: "Deliverables, shoot days and a post plan the client can sign off",
      f2N: "Example: Just the Two of Us, a 60-second hero film in five chapters for the LYNK & CO 900, planned as a two-day shoot in Ras Al Khaimah.",
      f2B1: "Open the LYNK & CO 900 proposal",
      svH2: "Crew, talent and production services",
      pressLink: "Read the press feature",
      skip: 'Skip to the work', navSel: 'Selected work', navAi: 'AI Studio', navFilms: 'Films by type', navCases: 'Case studies', navCta: 'Start a project',
      roles: 'Creative film producer & AI creative director',
      heroSub: 'Fourteen years of commercials, music videos and social content across the Gulf and Egypt, and films directed with AI.',
      heroBtn1: 'See the work', heroBtn2: 'Visit the AI Studio',
      f1: 'years in production', f2: 'projects', f3: 'films to watch', f4b: '4 markets', f4: 'UAE, KSA, Egypt, Lebanon',
      selE: 'Selected work', selH: 'Seven projects to start with', selP: 'Hover a film to see it move. Click to watch it with sound.', selPTouch: 'The films play as you scroll. Tap one to watch it with sound.',
      aiE: 'AI Studio', aiH1: 'Ideas that', aiH2: 'render.',
      aiP: 'Where a one-line idea becomes a finished film. I direct brand commercials and my own micro-dramas with AI, and fourteen years on real sets decide what goes in the frame.',
      aiBtn: 'Enter the AI Studio', aiBtn2: 'See the micro-dramas',
      aiFilmsH: 'Brand films made with AI', aiFilmsP: 'Commercials directed with AI from the first mood board to the final frame, for Nahool, LYNK & CO, ADCB, Rawaa Rice and Doux.',
      nProj: function (n) { return n + (n === 1 ? ' project' : ' projects'); },
      films: function (n) { return n + (n === 1 ? ' film' : ' films'); }, photos: function (n) { return n + (n === 1 ? ' photo' : ' photos'); },
      episodes: function (n) { return n + (n === 1 ? ' episode' : ' episodes'); },
      showAll: function (n) { return 'Show all ' + n; },
      casesE: 'Case studies', casesH: 'Three campaigns, up close', playCase: 'Play the case film',
      c1H: 'Treva: a rap song for the home economist',
      c1P: "The brief was to reach homemakers in Saudi Arabia. We wrote a rap song that calls them the household's economists and shot it as a music video.",
      c2H: 'Vatika Fruitamin: #WhatsYourFlavour', c2P: 'A jingle built for TikTok and a set of films for the hair-mask range.',
      c3H: 'Dubai Mallathon: a whole city in motion', c3P: 'Dubai turned its malls into running tracks, and THREE59 covered the event. I led the video production department: photographers, videographers, content creators and editors, working as one team.',
      stMalls: 'Malls', stRuns: 'Runs', stRaces: 'Races', vDaily: 'Daily', vWeekly: 'Weekly',
      stSales: 'Increase in sales', stReach: 'Reach', stCtr: 'Click-through rate', stTraffic: 'Increase in traffic',
      caseNote: "Figures as reported in the campaign's case film.",
      btsE: 'On set', btsH: 'Behind the scenes', btsP: 'Some of the shoot days, before the edit.',
      svE: 'Beyond the film',
      sv1H: 'Talent and casting', sv1P: 'Actors, models, presenters and voice artists from the Gulf, Egypt and Lebanon.',
      sv2H: 'Production services', sv2P: 'Crew, equipment, locations and permits, with one contact from the recce to delivery.',
      sv3H: 'Where', sv3P: 'United Arab Emirates, Saudi Arabia, Egypt and Lebanon.',
      povE: 'Off duty', povH: 'I also act. Once.', povP: "A sketch from the office: what happens when you help a stranger strictly according to your job title. I'm in it. Casting directors, go easy.",
      ctE: 'Contact', ctH1: 'Got a script, a deck, or just', ctH2: 'a shoot date?', ctP: "Send whatever you have. I'll reply with how I'd make it and what it would take.", ctEmail: 'Email',
      foot: 'Client names and campaigns belong to their owners.',
      close: 'Close', behance: 'See this project on Behance', film: 'Film', photo: 'Photo', lang: 'العربية',
      curPlay: 'Play', curView: 'View photos', tabsPrev: 'Earlier sections', tabsNext: 'More sections'
    },
    ar: {
      sbE: "دراما قصيرة بعلامة تجارية · إدماج داخل السيارة · لي أوتو",
      sbH1: "النجم",
      sbH2: "في المقعد الخلفي",
      sbTag: "طلب عشرين دقيقة فقط، ثم اختفى.",
      sbP: "مسلسل تشويق عمودي من خمس عشرة حلقة تدور أحداثه في الرياض، بُني حول سيارة Li L9. نجم بوب يطلب من سائقته إيقاف التتبّع ثم يختفي، وكل دليل تحتاجه لتبرئة اسمها مخبّأ في السيارة.",
      sbLive: "التتبّع متوقف",
      sbTo: "حتى بدء العرض · موسم الرياض",
      sbW: "شاهد الحلقات",
      sbCase: "دراسة الحالة وعرض العلامة كاملين",
      sbNote: "مسلسل مقترح بعلامة تجارية، قدّمته THREE59 إلى لي أوتو، وليس حملة بتكليف من العلامة.",
      tdNew: "جديد",
      tdE: "دراما قصيرة بعلامة تجارية · إدماج المنتج",
      tdH: "عشرة آلاف مشروب نحو الانتقام",
      tdTag: "لُفّقت لها التهمة في ساعة، وأمامها ثلاثون يوماً لتستعيد حياتها كوباً بعد كوب.",
      tdP: "مسلسل عمودي من عشر حلقات تدور أحداثه في دبي، كُتب لتقود العلامة التجارية الحبكة بدل أن تقطعها. كل علبة «ماي دبي» تفتحها لوسيا تُسقط حلقتها في الجرة، والجرة هي العدّ التنازلي.",
      tdJar: "حلقة علبة في الجرة · الهدف ١٠٬٠٠٠",
      tdW1: "شاهد الحلقة الأولى",
      tdW2: "الحلقة الثانية",
      tdCase: "دراسة الحالة وعرض العلامة كاملين",
      tdNote: "مسلسل مقترح بعلامة تجارية، و«ماي دبي» فيه مثال توضيحي، وليس حملة بتكليف من العلامة.",
      navServices: "الخدمات",
      navPress: "الصحافة",
      prE: "في الصحافة",
      prH: "أعمالي في صحافة الإعلان",
      prP: "ثلاث حملات من إنتاجي نشرتها مجلة Campaign Middle East وموقع Ads of the World التابع لشبكة كليو.",
      pr1D: "28 نوفمبر 2025",
      pr1H: "حملة دو للدجاج المصنوعة بالذكاء الاصطناعي في السعودية",
      pr2D: "أغسطس 2024",
      pr2H: "حملة سكيتشرز للعودة إلى المدارس، على شاشات الإمارات والسعودية",
      pr3D: "نوفمبر 2024",
      pr3H: "«هي أدرى» لتريفا، أغنية باللهجة النجدية",
      prGo: "اقرأ المقال",
      svH: "وأبني أيضًا ما يقف خلف الأفلام",
      svP: "الفرق والأنظمة التي تسلّم العمل في موعده، والعروض التي تكسب المشروع من البداية.",
      f1E: "لوكالات الإعلان وشركات الإنتاج",
      f1H: "فرق الإنتاج وأنظمة الترافيك",
      f1P: "أؤسس أقسام إنتاج الفيديو لوكالات الإعلان وشركات الإنتاج: من يفعل ماذا، وكيف ينتقل البريف من أول اتصال حتى النسخة النهائية، وكيف تُسعَّر كل مهمة وتُتابَع وتُراجَع. وفي القلب نظام ترافيك يعمل عليه الفريق كله.",
      f1L1: "سبع مراحل من البريف حتى الأرشفة، مع ثلاث بوابات للجودة",
      f1L2: "جدول متابعة حي لكل مهمة ومسؤول وموعد وقطعة معدات",
      f1L3: "ميزانيات تُبنى قبل بيع الفكرة، بثلاثة مستويات: مختصر ومختلط وكامل",
      f1L4: "قائمة موردين مُقيَّمة، ومعدات مُرمَّزة، ومصفوفة مهارات للتدريب",
      f1N: "Production Desk هو التطبيق الذي بنيته لإدارة ذلك: المدير يوزّع المهام، والفريق يقبلها ويسلّمها مرحلة بمرحلة، وكل مهمة تُغلق تُحدّث تقييم الأداء.",
      f1B1: "جرّب نسخة Production Desk التجريبية",
      f1B2: "اقرأ عرض تأسيس القسم",
      f2E: "للعلامات التجارية والوكالات",
      f2H: "عروض إبداعية تبيع الفكرة",
      f2P: "الفكرة الجيدة تحتاج من يشتريها. أكتب وأصمّم العرض الذي يبيعها، ليرى العميل الفيلم قبل أن يُحجز يوم تصوير واحد.",
      f2L1: "الرؤية والفكرة والسيناريو، فصلًا بفصل",
      f2L2: "صور رئيسية بالذكاء الاصطناعي بالمنتج الحقيقي والممثلين ومواقع التصوير",
      f2L3: "الأزياء والإضاءة وحركة الكاميرا، واضحة للعميل",
      f2L4: "المخرجات وأيام التصوير وخطة ما بعد الإنتاج، جاهزة للاعتماد",
      f2N: "مثال: Just the Two of Us، فيلم رئيسي مدته 60 ثانية في خمسة فصول لسيارة لينك آند كو 900، مخطط له يوما تصوير في رأس الخيمة.",
      f2B1: "افتح عرض لينك آند كو 900",
      svH2: "الطواقم والمواهب وخدمات الإنتاج",
      pressLink: "اقرأ المقال الصحفي",
      skip: 'انتقل إلى الأعمال', navSel: 'أعمال مختارة', navAi: 'استوديو الذكاء الاصطناعي', navFilms: 'الأفلام حسب النوع', navCases: 'دراسات حالة', navCta: 'ابدأ مشروعًا',
      roles: 'منتج أفلام إبداعي ومخرج إبداعي بالذكاء الاصطناعي',
      heroSub: 'أربعة عشر عامًا من الإعلانات والأغاني المصوّرة ومحتوى السوشيال ميديا في الخليج ومصر، وأفلام أخرجتها بالذكاء الاصطناعي.',
      heroBtn1: 'شاهد الأعمال', heroBtn2: 'زر استوديو الذكاء الاصطناعي',
      f1: 'عامًا في الإنتاج', f2: 'مشروعًا', f3: 'فيلمًا للمشاهدة', f4b: '4 أسواق', f4: 'الإمارات، السعودية، مصر، لبنان',
      selE: 'أعمال مختارة', selH: 'سبعة مشاريع للبداية', selP: 'مرّر على الفيلم ليتحرك، واضغط لتشاهده بالصوت.', selPTouch: 'تعمل الأفلام وأنت تتصفح. اضغط على أي فيلم لتشاهده بالصوت.',
      aiE: 'استوديو الذكاء الاصطناعي', aiH1: 'أفكار تتحول', aiH2: 'إلى صورة.',
      aiP: 'هنا تتحول فكرة من سطر واحد إلى فيلم كامل. أُخرج إعلانات العلامات ومسلسلاتي القصيرة بالذكاء الاصطناعي، وأربعة عشر عامًا في مواقع التصوير الحقيقية تحدد ما يدخل الكادر.',
      aiBtn: 'ادخل استوديو الذكاء الاصطناعي', aiBtn2: 'شاهد الدراما القصيرة',
      aiFilmsH: 'أفلام علامات صُنعت بالذكاء الاصطناعي', aiFilmsP: 'إعلانات أخرجتها بالذكاء الاصطناعي من أول لوحة إلهام حتى آخر لقطة، لنحول ولينك آند كو وبنك أبوظبي التجاري وأرز رواء ودو.',
      nProj: function (n) { return n + ' مشروع'; },
      films: function (n) { return n + ' فيلم'; }, photos: function (n) { return n + ' صورة'; },
      episodes: function (n) { return n + ' حلقات'; },
      showAll: function (n) { return 'اعرض الكل (' + n + ')'; },
      casesE: 'دراسات حالة', casesH: 'ثلاث حملات عن قرب', playCase: 'شاهد فيلم الحملة',
      c1H: 'تريفا: أغنية راب لاقتصادية المنزل',
      c1P: 'كان المطلوب الوصول إلى ربّات البيوت في السعودية. كتبنا أغنية راب تسمّيهنّ «اقتصاديات المنزل»، وصوّرناها فيديو كليب.',
      c2H: 'فاتيكا فروتامين: ‎#WhatsYourFlavour', c2P: 'جِنغل صُمّم لتيك توك مع مجموعة أفلام لسلسلة أقنعة الشعر.',
      c3H: 'دبي مولاثون: مدينة كاملة تتحرّك', c3P: 'حوّلت دبي مراكز التسوّق إلى مضامير للجري، وتولّت THREE59 تغطية الحدث. قدتُ قسم إنتاج الفيديو: مصوّرون وصنّاع محتوى ومونتيرون يعملون فريقًا واحدًا.',
      stMalls: 'مراكز تسوّق', stRuns: 'الجري', stRaces: 'السباقات', vDaily: 'يومي', vWeekly: 'أسبوعية',
      stSales: 'زيادة في المبيعات', stReach: 'وصول', stCtr: 'نسبة النقر', stTraffic: 'زيادة في الزيارات',
      caseNote: 'الأرقام كما وردت في فيلم الحملة.',
      btsE: 'في موقع التصوير', btsH: 'كواليس التصوير', btsP: 'أيام من مواقع التصوير، قبل المونتاج.',
      svE: 'أبعد من الفيلم',
      sv1H: 'المواهب والكاستينغ', sv1P: 'ممثلون وعارضون ومقدّمون ومعلّقون صوتيون من الخليج ومصر ولبنان.',
      sv2H: 'خدمات الإنتاج', sv2P: 'طواقم ومعدات ومواقع تصوير وتصاريح، مع جهة اتصال واحدة من المعاينة حتى التسليم.',
      sv3H: 'أين', sv3P: 'الإمارات والسعودية ومصر ولبنان.',
      povE: 'خارج الدوام', povH: 'وأمثّل أيضًا. مرة واحدة.', povP: 'اسكتش من المكتب: ماذا يحدث حين تساعد غريبًا بحسب مسمّاك الوظيفي فقط. أنا أحد الممثلين. رفقًا بي يا مديري الكاستينغ.',
      ctE: 'تواصل', ctH1: 'عندك نص أو عرض أو حتى', ctH2: 'موعد تصوير فقط؟', ctP: 'أرسل ما لديك، وسأرد عليك بطريقة تنفيذه وما يحتاجه.', ctEmail: 'البريد الإلكتروني',
      foot: 'أسماء العملاء والحملات ملك لأصحابها.',
      close: 'إغلاق', behance: 'شاهد المشروع على Behance', film: 'فيلم', photo: 'صورة', lang: 'English',
      curPlay: 'تشغيل', curView: 'عرض الصور', tabsPrev: 'الأقسام السابقة', tabsNext: 'أقسام أخرى'
    }
  };
  var VT_AR = { 'Hero film': 'الفيلم الرئيسي', 'Behind the scenes': 'الكواليس', 'Case film': 'فيلم الحملة', 'CEO interview': 'لقاء الرئيس التنفيذي', 'Film': 'الفيلم', 'Trailer': 'الإعلان التشويقي', 'TV commercial': 'الإعلان التلفزيوني', 'Music video': 'فيديو كليب' };
  // One line under each selected project (shown on hover).
  var SEED = {
    'ajmal-perfumes-untold-stories': ['Hero film, behind the scenes and a CEO interview for the Untold Stories campaign.', 'الفيلم الرئيسي والكواليس ولقاء الرئيس التنفيذي لحملة Untold Stories.'],
    'hublot-x-seddiqi-75th-anniversary': ['From concept to delivery in one week, for the 75th anniversary.', 'من الفكرة إلى التسليم في أسبوع واحد، للذكرى الخامسة والسبعين.'],
    'skechers-back-to-school': ['The Back to school TVC and the 2025 campaign, with behind the scenes.', 'إعلان العودة إلى المدارس وحملة 2025، مع الكواليس.'],
    'hublot-x-seddiqi-big-bang-75th-titanium': ['The titanium Big Bang, made for Seddiqi\'s 75th anniversary.', 'إصدار بيغ بانغ من التيتانيوم بمناسبة الذكرى الخامسة والسبعين لصدّيقي.'],
    'skechers-back-to-school-2025': ['Back to school 2025, shot in the lab, the gym and the art room, with behind the scenes.', 'العودة إلى المدارس 2025، صُوّر في المختبر والصالة الرياضية ومرسم المدرسة، مع الكواليس.'],
    'treva-home-economist': ['A rap song for Saudi homemakers, shot as a music video.', 'أغنية راب لربّات البيوت في السعودية، صُوّرت فيديو كليب.'],
    'ghamran-camp-documentary': ['A documentary from the Ghamran desert camp.', 'فيلم وثائقي من مخيم غمران الصحراوي.'],
    'emaar-new-year-s-eve-film': ["The visitor film for New Year's Eve in Downtown Dubai.", 'فيلم الزوّار لليلة رأس السنة في وسط مدينة دبي.'],
    'rawaa-rice-the-longer-table': ['The longer the grain, the longer the table. Made with AI.', 'كلما طالت الحبّة، طالت المائدة. صُنع بالذكاء الاصطناعي.']
  };
  var SECS = [
    { id: 'tvc', kind: 'wide',
      en: ['TV commercials', 'Hero films for TV and digital. I take them from the script through casting, the shoot and post to the final master.'],
      ar: ['الإعلانات التلفزيونية', 'أفلام رئيسية للتلفزيون والمنصات الرقمية. أتولّاها من النص إلى الكاستينغ والتصوير والمونتاج حتى النسخة النهائية.'] },
    { id: 'music', kind: 'wide',
      en: ['Music videos', 'Songs written for brands and shot as full music videos: the Treva rap for Saudi homemakers, and Just One Tweak, which I wrote and directed. The newest is a fairy tale for Loveena Clinic, made with AI.'],
      ar: ['الأغاني المصوّرة', 'أغانٍ تُكتب للعلامات وتُصوَّر فيديو كليب كاملًا، مثل أغنية الراب لتريفا في السعودية، وأغنية Just One Tweak التي كتبتها وأخرجتها. وأحدثها حكاية خيالية لعيادة لوفينا، صُنعت بالذكاء الاصطناعي.'] },
    { id: 'drama', kind: 'drama',
      en: ['Micro-drama', 'Vertical series that I write and direct with AI: five originals, and two branded series built around product placement: The Superstar in My Back Seat for Li Auto, and Ten Thousand Drinks to Revenge. Episodes run one to two minutes.'],
      ar: ['الدراما القصيرة', 'مسلسلات عمودية أكتبها وأخرجها بالذكاء الاصطناعي: خمسة أصلية، ومسلسلان بعلامات تجارية مبنيّان على إدماج المنتج: «النجم في المقعد الخلفي» لـ«لي أوتو»، و«عشرة آلاف مشروب نحو الانتقام». مدة الحلقة من دقيقة إلى دقيقتين.'] },
    { id: 'social', kind: 'tall',
      en: ['Short formats', 'Reels, TikToks and daily event coverage. At Dubai Mallathon my team filmed six malls and delivered new content every day.'],
      ar: ['المحتوى القصير', 'ريلز وتيك توك وتغطيات يومية للفعاليات. في دبي مولاثون صوّر فريقي في ستة مولات وسلّم محتوى جديدًا كل يوم.'] },
    { id: 'cgi', kind: 'wide',
      en: ['CGI', 'Product films and city-scale scenes built in 3D, for Hublot, Emaar and Dubai Silicon Oasis.'],
      ar: ['أفلام CGI', 'أفلام منتجات ومشاهد بحجم المدينة تُبنى بالأبعاد الثلاثية، لهوبلو وإعمار وواحة دبي للسيليكون.'] },
    { id: 'doc', kind: 'wide',
      en: ['Documentaries and event films', "Real people and real places: the Ghamran desert camp, the runners of Dubai Mallathon, Emaar's New Year's Eve."],
      ar: ['الأفلام الوثائقية وأفلام الفعاليات', 'ناس حقيقيون وأماكن حقيقية: مخيم غمران الصحراوي، وعدّاؤو دبي مولاثون، وليلة رأس السنة مع إعمار.'] },
    { id: 'photo', kind: 'photo',
      en: ['Photography', 'Food, product and campaign key visuals, shot alongside the films or on their own.'],
      ar: ['التصوير الفوتوغرافي', 'تصوير الطعام والمنتجات والصور الرئيسية للحملات، مع الأفلام أو في جلسات مستقلة.'] }
  ];
  var PRESS = {
    'doux-a-day-with-doux': 'https://campaignme.com/saudi-arabias-doux-chicken-contatious-launch-ai-powered-campaign/',
    'skechers-back-to-school': 'https://www.adsoftheworld.com/campaigns/back-to-school-a490c419-e4b3-4a18-a45f-2a95e914b4c7',
    'treva-home-economist': 'https://www.adsoftheworld.com/campaigns/treva-s-new-product-launch'
  };
  var CLIENTS = [["hublot.webp", "Hublot", 37], ["emaar.webp", "Emaar", 29], ["skechers.webp", "Skechers", 21], ["ajmal.webp", "Ajmal Perfumes", 54], ["mashreq.webp", "Mashreq", 25], ["abbott.webp", "Abbott", 31], ["treva.webp", "Treva", 40], ["homebox.webp", "Home Box", 47], ["lynk.webp", "LYNK & CO", 26], ["adcb.webp", "ADCB", 33], ["nivea.webp", "NIVEA", 47], ["mercedes.webp", "Mercedes-Benz", 47], ["sgh.webp", "Saudi German Health", 44], ["talabat.webp", "talabat", 30], ["osnplus.webp", "OSN+", 42], ["dabur.webp", "Dabur", 46], ["doux.webp", "Doux", 39], ["oxfam.webp", "Oxfam", 49]];  // [file in media/logos, brand, display height px]

  var lang = 'en';
  try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}
  if (!T[lang]) lang = 'en';
  var L = function () { return lang === 'ar' ? 1 : 0; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var t = function (k) { return T[lang][k]; };
  var byId = {};
  P.forEach(function (p) { byId[p.id] = p; });
  // Mostafa's own film: has its own section, so it stays out of the project lists in data.js.
  byId['the-guy-who-figures-it-out'] = { id: 'the-guy-who-figures-it-out', client: 'Mostafa Elsayaad', title: 'The Guy Who Figures It Out', cats: [], images: [], credits: [],
    videos: [{ src: 'media/film/the-guy-who-figures-it-out.mp4?v=3', poster: 'media/film/poster.jpg?v=2', w: 1280, h: 720, d: 167, t: '' }] };
  var inCat = function (c) { return P.filter(function (p) { return p.cats.indexOf(c) > -1; }); };
  var fmt = function (s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
  var vTitle = function (p, v, i) {
    var name = v.t || (p.videos.length === 1 ? 'Film' : '');
    if (!name) return t('film') + ' ' + (i + 1);
    if (lang === 'ar') { if (VT_AR[name]) return VT_AR[name]; return name.replace('Episode', 'الحلقة').replace('Teaser', 'تشويق'); }
    return name;
  };
  var play = function (v) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); };

  /* ---------- hero, marquee, facts ---------- */
  var reel = $('#reel');
  if (reduce) { reel.removeAttribute('autoplay'); reel.pause(); }
  CLIENTS.concat(CLIENTS).forEach(function (c) {
    var i = el('img'); i.src = 'media/logos/' + c[0]; i.alt = c[1]; i.title = c[1]; i.style.height = c[2] + 'px'; i.decoding = 'async';
    $('#clients').append(i);
  });

  /* ---------- cards ---------- */
  // Muted inline preview video on a card; shared by desktop hover and mobile in-view play.
  function startPreview(card, src, start) {
    stopPreview(card);
    var vid = el('video'); vid.muted = true; vid.loop = true; vid.playsInline = true;
    vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
    vid.src = src + (start ? '#t=' + start : '');
    card.insertBefore(vid, card.children[1]);
    vid.addEventListener('playing', function () { if (card._pv === vid) card.classList.add('playing'); });
    card._pv = vid;
    play(vid);
    return vid;
  }
  function stopPreview(card) {
    card.classList.remove('playing');
    var vid = card._pv; if (!vid) return;
    card._pv = null;
    vid.pause(); vid.removeAttribute('src'); vid.load(); vid.remove();
  }
  function hoverPlay(card, src, start) {
    if (!canHover || reduce || !src) return;
    var timer, prog, raf;
    function tick() {
      var vid = card._pv;
      if (!vid || !prog) return;
      if (vid.duration) prog.style.transform = 'scaleX(' + Math.min(1, vid.currentTime / vid.duration) + ')';
      raf = requestAnimationFrame(tick);
    }
    card.addEventListener('pointerenter', function () {
      timer = setTimeout(function () {
        startPreview(card, src, start);
        prog = el('span', 'prog'); prog.setAttribute('aria-hidden', 'true'); card.append(prog);
        raf = requestAnimationFrame(tick);
      }, 160);
    });
    card.addEventListener('pointerleave', function () {
      clearTimeout(timer); cancelAnimationFrame(raf);
      if (prog) { prog.remove(); prog = null; }
      stopPreview(card);
    });
  }
  // o: {cls, img, client, title, seed, dur, count, hover, start, go}
  function tile(base, o) {
    var b = el('button', base + (o.cls ? ' ' + o.cls : '')); b.type = 'button';
    b.setAttribute('data-count', o.count || '');
    var img = el('img'); img.loading = 'lazy'; img.alt = ''; img.src = o.img;
    b.append(img, el('span', 'shade'));
    if (base === 'film') { var pl = el('span', 'play'); pl.innerHTML = SVG; b.append(pl); if (o.dur) b.append(el('span', 'dur', o.dur)); }
    var m = el('span', 'meta');
    m.append(el('span', 'client', o.client), el('h3', '', o.title));
    if (o.seed) m.append(el('span', base === 'film' ? 'seed' : 'line', o.seed));
    b.append(m);
    b.addEventListener('click', o.go);
    hoverPlay(b, o.hover, o.start);
    return b;
  }
  function count(p) { return p.videos.length ? t('films')(p.videos.length) : t('photos')(p.images.length); }
  // The count pill only when it says something: not for a single film with no photos.
  function badge(p) {
    if (p.videos.length === 1 && !p.images.length) return '';
    if (p.videos.length && p.images.length) return t('films')(p.videos.length) + ' · ' + t('photos')(p.images.length);
    return count(p);
  }
  function wide(p, cls, seed) {
    var v = p.videos[0], c = badge(p);
    return tile('film', { cls: cls, img: p.still || p.cover, client: p.client, title: p.title, seed: seed || '', dur: c, count: c,
      hover: p.loop || (v && v.src), start: p.loop || !v ? 0 : Math.min(4, Math.floor(v.d / 4)), go: function () { openProject(p.id, 0); } });
  }
  function tall(p, kind) {
    var v = p.videos.filter(function (x) { return x.h > x.w; })[0] || p.videos[0];
    if (kind === 'photo') return tile('reel', { img: p.images[0].th, client: p.client, title: p.title, seed: t('photos')(p.images.length), count: t('photos')(p.images.length), go: function () { openProject(p.id, 0, true); } });
    var seed = kind === 'drama' ? (p.line || '') : count(p);
    var eps = t('episodes')(Math.max(1, p.videos.length - 1));
    return tile('reel', { img: v.poster, client: kind === 'drama' ? eps : p.client, title: kind === 'drama' ? p.client : p.title, seed: seed,
      count: kind === 'drama' ? eps : badge(p),
      hover: v.src, start: Math.min(4, Math.floor(v.d / 4)), go: function () { openProject(p.id, p.videos.indexOf(v)); } });
  }
  function withMore(host, cards, limit) {
    cards.forEach(function (c, i) { if (i >= limit) c.classList.add('is-extra'); host.append(c); });
    if (cards.length <= limit) return null;
    var more = el('div', 'more'), b = el('button', 'btn btn-ghost', t('showAll')(cards.length)); b.type = 'button';
    b.addEventListener('click', function () { host.classList.add('open'); more.remove(); fitRows(host); });
    more.append(b); return more;
  }

  /* ---------- complete rows ---------- */
  var mqWide = window.matchMedia('(min-width: 901px)'), mqMid = window.matchMedia('(min-width: 701px) and (max-width: 900px)');
  function baseSpan(c) {
    var k = c.classList;
    return k.contains('xl') ? 6 : k.contains('l') ? 4 : k.contains('m') ? 3 : 2;
  }
  function setSpan(c, n) {
    c.style.gridColumn = 'span ' + n;
    if (n === 6) c.classList.add('fill-wide');
  }
  function fitRows(grid) {
    if (!grid) return;
    var all = $$('.film', grid);
    all.forEach(function (c) { c.style.gridColumn = ''; c.classList.remove('fill-wide'); });
    var open = grid.classList.contains('open');
    var cards = all.filter(function (c) { return open || !c.classList.contains('is-extra'); });
    if (!cards.length) return;
    if (mqWide.matches) {
      var rows = [[]], pos = 0;
      cards.forEach(function (c) {
        var s = baseSpan(c);
        if (pos + s > 6) { rows.push([]); pos = 0; }
        rows[rows.length - 1].push(c); pos += s;
      });
      if (pos >= 6) return;
      var last = rows[rows.length - 1], k = last.length, prev = rows[rows.length - 2];
      if (k === 1 && baseSpan(last[0]) === 2 && prev && prev.length === 3 && prev.every(function (c) { return baseSpan(c) === 2; })) {
        prev.concat(last).forEach(function (c) { setSpan(c, 3); });
        return;
      }
      if (6 % k === 0) last.forEach(function (c) { setSpan(c, 6 / k); });
    } else if (mqMid.matches) {
      var halves = cards.filter(function (c) { return !c.classList.contains('xl') && !c.classList.contains('l'); });
      if (halves.length % 2) setSpan(halves[halves.length - 1], 6);
    }
  }
  function rowGrids() { return $$('.sec .films').concat([$('#aiFilms'), $('#btsFilms')]); }
  var fitQueued;
  window.addEventListener('resize', function () {
    clearTimeout(fitQueued);
    fitQueued = setTimeout(function () { rowGrids().forEach(function (g) { fitRows(g); posUpdate(g); }); }, 150);
  });

  /* ---------- mobile swipe rows: position counter ---------- */
  var mqRow = window.matchMedia('(max-width: 700px)');
  function posUpdate(grid) {
    var out = grid && grid._pos; if (!out) return;
    var cards = $$('.film', grid), n = cards.length;
    if (!n) { out.textContent = ''; return; }
    var idx = 0;
    if (mqRow.matches) {
      var rtl = getComputedStyle(grid).direction === 'rtl', g = grid.getBoundingClientRect(), cs = getComputedStyle(grid);
      var edge = rtl ? g.right - parseFloat(cs.paddingRight) : g.left + parseFloat(cs.paddingLeft), best = Infinity;
      cards.forEach(function (c, i) {
        var r = c.getBoundingClientRect(), d = Math.abs((rtl ? r.right : r.left) - edge);
        if (d < best) { best = d; idx = i; }
      });
      if (Math.abs(grid.scrollLeft) >= grid.scrollWidth - grid.clientWidth - 1 && grid.scrollWidth > grid.clientWidth) idx = n - 1;
    }
    out.firstChild.textContent = (idx + 1) + ' / ' + n;
  }
  function setupRow(grid) {
    if (!grid) return;
    if (!grid._pos) {
      var out = el('div', 'pos'); out.setAttribute('aria-hidden', 'true'); out.append(el('span'));
      grid.parentNode.insertBefore(out, grid.nextSibling); grid._pos = out;
      var queued = false;
      grid.addEventListener('scroll', function () {
        if (queued) return; queued = true;
        requestAnimationFrame(function () { queued = false; posUpdate(grid); });
      }, { passive: true });
    }
    posUpdate(grid);
  }

  function renderSelected() {
    var box = $('#selected'); box.textContent = '';
    var shape = ['xl', 'm', 'm', 'l', 's', 'm', 'm'];
    P.filter(function (p) { return p.feat; }).forEach(function (p, i) {
      var c = wide(p, shape[i] || 'm', SEED[p.id] ? SEED[p.id][L()] : '');
      if (p.loop) c.setAttribute('data-loop', p.loop);
      box.append(c);
    });
    inView(box);
  }

  /* ---------- mobile: play the most visible selected film in view ---------- */
  var ivObs = null, ivCur = null;
  function inView(box) {
    if (ivObs) { ivObs.disconnect(); ivObs = null; }
    if (ivCur) { stopPreview(ivCur); ivCur = null; }
    if (canHover || reduce || !('IntersectionObserver' in window)) return;
    if (navigator.connection && navigator.connection.saveData) return;
    var cards = $$('.film[data-loop]', box);
    ivObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target._ratio = e.isIntersecting ? e.intersectionRatio : 0; });
      var best = null;
      cards.forEach(function (c) { if ((c._ratio || 0) >= 0.6 && (!best || c._ratio > best._ratio)) best = c; });
      if (best === ivCur) return;
      if (ivCur) stopPreview(ivCur);
      ivCur = best;
      if (best) startPreview(best, best.getAttribute('data-loop'), 0);
    }, { threshold: [0.6, 0.8, 1] });
    cards.forEach(function (c) { ivObs.observe(c); });
  }
  function renderSections() {
    var box = $('#sections'); box.textContent = '';
    SECS.forEach(function (s) {
      var list = inCat(s.id); if (s.id === 'photo') list = list.filter(function (p) { return p.images.length; });
      if (!list.length) return;
      var sec = el('section', 'sec' + (s.id === 'drama' ? ' ai-skin' : '')); sec.id = 'sec-' + s.id;
      var wrap = el('div', 'wrap'), head = el('div', 'head'), left = el('div');
      left.append(el('span', 'eyebrow', t('nProj')(list.length)), el('h2', '', s[lang][0]));
      head.append(left, el('p', 'sub', s[lang][1]));
      var grid, more;
      if (s.kind === 'wide') {
        grid = el('div', 'films even');
        more = withMore(grid, list.map(function (p, i) { return wide(p, i < 2 ? 'm' : ''); }), 8);
      } else {
        grid = el('div', 'wall' + (s.kind === 'drama' ? ' drama' : s.kind === 'photo' ? ' photo' : ''));
        more = withMore(grid, list.map(function (p) { return tall(p, s.kind); }), 12);
      }
      wrap.append(head, grid); if (more) wrap.append(more);
      sec.append(wrap); box.append(sec);
      if (s.kind === 'wide') { fitRows(grid); setupRow(grid); }
    });
    // AI films
    var ai = inCat('ai'), ab = $('#aiFilms'); ab.textContent = '';
    $('#aiCount').textContent = t('nProj')(ai.length);
    ai.forEach(function (p, i) {
      var v = p.videos[0];
      ab.append(tile('film', { cls: i === 0 ? 'l' : i === 1 ? 's' : i < 4 ? 'm' : '', img: p.still || v.poster, client: p.client, title: p.title, dur: badge(p), count: badge(p),
        hover: p.loop || v.src, start: p.loop ? 0 : Math.min(4, Math.floor(v.d / 4)), go: function () { openProject(p.id, 0); } }));
    });
    // behind the scenes
    var bb = $('#btsFilms'); bb.textContent = '';
    P.forEach(function (p) {
      p.videos.forEach(function (v, i) {
        if (v.t !== 'Behind the scenes') return;
        bb.append(tile('film', { cls: 'm', img: v.poster, client: t('btsH'), title: p.client, dur: fmt(v.d), hover: v.src, start: Math.min(6, Math.floor(v.d / 4)), go: function () { openProject(p.id, i); } }));
      });
    });
    [ab, bb].forEach(function (g) { fitRows(g); setupRow(g); });
  }

  /* ---------- AI studio visuals ---------- */
  (function () {
    var box = $('#stills'); if (!STILLS.length) return;
    var half = Math.ceil(STILLS.length / 2);
    [STILLS.slice(0, half), STILLS.slice(half)].forEach(function (set) {
      var row = el('div', 'row');
      set.concat(set).forEach(function (src) { var i = el('img'); i.loading = 'lazy'; i.alt = ''; i.src = src; row.append(i); });
      box.append(row);
    });
    var bg = $('#aiBg');
    if ('IntersectionObserver' in window && !reduce) new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { if (!bg.src) bg.src = bg.getAttribute('data-src'); play(bg); } else bg.pause(); });
    }, { rootMargin: '200px' }).observe(bg);
  })();

  /* ---------- viewer ---------- */
  var dlg = $('#viewer'), stage = $('#vwStage'), cur = null;
  function show(kind, i) {
    var p = cur; stage.textContent = '';
    if (kind === 'v') {
      var v = p.videos[i], vid = el('video');
      vid.controls = true; vid.playsInline = true; vid.autoplay = true; vid.poster = v.poster; vid.src = v.src;
      vid.addEventListener('ended', function () { if (i + 1 < p.videos.length) show('v', i + 1); });
      stage.append(vid);
    } else {
      var im = el('img'); im.alt = ''; im.src = p.images[i].src; stage.append(im);
    }
    $$('[data-k]', dlg).forEach(function (n) { n.setAttribute('aria-current', n.getAttribute('data-k') === kind + i); });
    var active = $('[data-k="' + kind + i + '"]', dlg); if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }
  function openProject(id, vi, photosFirst) {
    var p = byId[id]; if (!p) return; cur = p;
    $('#vwClient').textContent = p.client; $('#vwTitle').textContent = p.title;
    var list = $('#vwList'); list.textContent = '';
    p.videos.forEach(function (v, i) {
      var b = el('button', 'vw-item'); b.type = 'button'; b.setAttribute('data-k', 'v' + i);
      var img = el('img'); img.loading = 'lazy'; img.alt = ''; img.src = v.poster;
      var tx = el('span'); tx.append(el('b', '', vTitle(p, v, i)), el('small', '', fmt(v.d)));
      b.append(img, tx); b.addEventListener('click', function () { show('v', i); }); list.append(b);
    });
    if (p.images.length) {
      var ph = el('div', 'vw-photos');
      p.images.forEach(function (im, i) {
        var b = el('button'); b.type = 'button'; b.setAttribute('data-k', 'i' + i); b.setAttribute('aria-label', t('photo') + ' ' + (i + 1));
        var img = el('img'); img.loading = 'lazy'; img.alt = ''; img.src = im.th; b.append(img);
        b.addEventListener('click', function () { show('i', i); }); ph.append(b);
      });
      list.append(ph);
    }
    var cr = $('#vwCredits'); cr.textContent = '';
    p.credits.forEach(function (c) { cr.append(el('p', '', c)); });
    if (p.link) { var a = el('a', '', t('behance')); a.href = p.link; a.target = '_blank'; a.rel = 'noopener'; cr.append(a); }
    if (PRESS[p.id]) { var pa = el('a', '', t('pressLink')); pa.href = PRESS[p.id]; pa.target = '_blank'; pa.rel = 'noopener'; pa.style.marginInlineStart = '16px'; cr.append(pa); }
    cr.hidden = !p.credits.length && !p.link && !PRESS[p.id];
    $$('main video').forEach(function (v) { v.pause(); });
    curHide();
    if (!dlg.open) dlg.showModal();
    if (p.videos.length && !photosFirst) show('v', Math.min(vi || 0, p.videos.length - 1)); else show('i', 0);
    try { history.replaceState(null, '', '#p/' + id); } catch (e) {}
  }
  function closeViewer() {
    stage.textContent = ''; if (dlg.open) dlg.close();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (!reduce && window.scrollY < window.innerHeight) play(reel);
    if (ivCur && ivCur._pv) play(ivCur._pv);
  }
  $('#vwClose').addEventListener('click', closeViewer);
  // silent preview in the film section
  (function () {
    var v = $('#myFilmLoop'), seen = false; if (!v || reduce || !('IntersectionObserver' in window)) return;
    v.addEventListener('playing', function () { v.classList.add('on'); });
    new IntersectionObserver(function (es) {
      seen = es[es.length - 1].isIntersecting;
      if (seen && !dlg.open) { if (!v.src) v.src = v.getAttribute('data-src'); play(v); } else v.pause();
    }, { threshold: 0.25 }).observe(v.parentNode);
    dlg.addEventListener('close', function () { if (seen) play(v); });
  })();
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeViewer(); });
  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = byId[b.getAttribute('data-open')]; if (!p) return;
      var v = b.getAttribute('data-v'); openProject(p.id, v === 'last' ? p.videos.length - 1 : +v);
    });
  });
  // Arrow keys step through the viewer's list (videos, then photos); mirrored in RTL.
  document.addEventListener('keydown', function (e) {
    if (!dlg.open || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    if (e.target && e.target.tagName === 'VIDEO') return;
    var items = $$('[data-k]', dlg), at = -1;
    items.forEach(function (n, i) { if (n.getAttribute('aria-current') === 'true') at = i; });
    var step = e.key === 'ArrowRight' ? 1 : -1;
    if (lang === 'ar') step = -step;
    var next = items[at + step];
    if (!next) return;
    e.preventDefault();
    next.click();
  });

  /* ---------- cursor label (desktop) ---------- */
  var curEl = null, curOn = false, curRaf = 0, curT = 0, cx = 0, cy = 0, tx = 0, ty = 0;
  function curHide() {
    if (!curEl || !curOn) return;
    curOn = false; curEl.classList.remove('on');
    cancelAnimationFrame(curRaf); curRaf = 0;
  }
  function curTarget(x, y) {
    var w = curEl.offsetWidth, h = curEl.offsetHeight;
    tx = lang === 'ar' ? x - 18 - w : x + 18;
    ty = y + 18;
    tx = Math.max(8, Math.min(tx, window.innerWidth - w - 8));
    ty = Math.max(8, Math.min(ty, window.innerHeight - h - 8));
  }
  function curFrame(now) {
    var dt = curT ? now - curT : 16, k = 1 - Math.exp(-dt / 70);
    curT = now;
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    curEl.style.translate = cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px';
    curRaf = curOn ? requestAnimationFrame(curFrame) : 0;
  }
  if (canHover && !reduce) {
    curEl = el('div', 'cur'); curEl.setAttribute('aria-hidden', 'true');
    curEl.append(el('b', '', t('curPlay')), el('small'));
    document.body.append(curEl);
    var lastX = 0, lastY = 0;
    document.addEventListener('pointerover', function (e) {
      var card = e.target.closest && e.target.closest('.film, .reel');
      if (!card || dlg.open || e.pointerType === 'touch') { curHide(); return; }
      var photo = card.classList.contains('reel') && card.parentNode && card.parentNode.classList.contains('photo');
      curEl.firstChild.textContent = t(photo ? 'curView' : 'curPlay');
      var c = card.getAttribute('data-count') || '';
      curEl.lastChild.textContent = c; curEl.lastChild.hidden = !c;
      lastX = e.clientX; lastY = e.clientY;
      if (!curOn) {
        curOn = true; curTarget(lastX, lastY); cx = tx; cy = ty;
        curEl.style.translate = cx + 'px ' + cy + 'px';
        curEl.classList.add('on');
        curT = 0; curRaf = requestAnimationFrame(curFrame);
      } else curTarget(lastX, lastY);
    });
    document.addEventListener('pointermove', function (e) {
      if (!curOn) return;
      lastX = e.clientX; lastY = e.clientY; curTarget(lastX, lastY);
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      if (!curOn) return;
      var to = e.relatedTarget, card = e.target.closest && e.target.closest('.film, .reel');
      if (!to || !card || !card.contains(to)) curHide();
    });
  }


  /* ---------- section tabs ---------- */
  var TABS = [
    ['work', 'Selected work', 'أعمال مختارة'], ['press', 'Press', 'الصحافة'], ['ai', 'AI Studio', 'استوديو الذكاء الاصطناعي'], ['superstar', 'Branded drama', 'دراما العلامات'], '|',
    ['sec-tvc', 'TVCs', 'الإعلانات'], ['sec-music', 'Music videos', 'الأغاني المصوّرة'], ['sec-drama', 'Micro-drama', 'الدراما القصيرة'],
    ['sec-social', 'Short formats', 'المحتوى القصير'], ['sec-cgi', 'CGI', 'CGI'], ['sec-doc', 'Documentaries', 'الوثائقيات'],
    ['sec-photo', 'Photography', 'التصوير الفوتوغرافي'], '|',
    ['cases', 'Case studies', 'دراسات حالة'], ['bts', 'Behind the scenes', 'كواليس التصوير'], ['services', 'Services', 'الخدمات']
  ];
  var tabLinks = [];
  function renderTabs() {
    var box = $('#tabs'); box.textContent = ''; tabLinks = [];
    box.setAttribute('aria-label', lang === 'ar' ? 'أقسام الموقع' : 'Sections');
    TABS.forEach(function (tb) {
      if (tb === '|') { box.append(el('span', 'sep')); return; }
      if (!document.getElementById(tb[0])) return;
      var a = el('a', '', tb[L() + 1]); a.href = '#' + tb[0];
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.getElementById(tb[0]);
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + tb[0]);
      });
      box.append(a); tabLinks.push([a, tb[0]]);
    });
    tabPrev.setAttribute('aria-label', t('tabsPrev')); tabNext.setAttribute('aria-label', t('tabsNext'));
    spy();
    tabArrows();
  }
  /* overflow arrows and scroll progress for the tab bar */
  var CHEV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var tabBox = $('#tabs'), tabPrev = el('button', 'tab-arrow tab-prev'), tabNext = el('button', 'tab-arrow tab-next');
  [tabPrev, tabNext].forEach(function (b) { b.type = 'button'; b.innerHTML = CHEV; b.hidden = true; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); });
  tabBox.parentNode.insertBefore(tabPrev, tabBox); tabBox.parentNode.append(tabNext);
  function tabArrows() {
    var max = tabBox.scrollWidth - tabBox.clientWidth, at = Math.abs(tabBox.scrollLeft);
    tabPrev.hidden = !(max > 1 && at > 1);
    tabNext.hidden = !(max > 1 && at < max - 1);
  }
  function tabGo(dir) {
    var d = dir * tabBox.clientWidth * 0.6 * (lang === 'ar' ? -1 : 1);
    tabBox.scrollBy({ left: d, behavior: reduce ? 'auto' : 'smooth' });
  }
  tabPrev.addEventListener('click', function () { tabGo(-1); });
  tabNext.addEventListener('click', function () { tabGo(1); });
  var tabQueued = false;
  tabBox.addEventListener('scroll', function () {
    if (tabQueued) return; tabQueued = true;
    requestAnimationFrame(function () { tabQueued = false; tabArrows(); });
  }, { passive: true });
  window.addEventListener('resize', tabArrows);
  if (document.fonts) {
    if (document.fonts.ready) document.fonts.ready.then(tabArrows);
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', tabArrows);
  }
  var navProg = el('span', 'nav-prog'); navProg.setAttribute('aria-hidden', 'true'); $('.nav').append(navProg);
  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    navProg.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ')';
  }
  var current = null;
  function spy() {
    var line = $('.nav').offsetHeight + 24, hit = null;
    tabLinks.forEach(function (x) {
      var n = document.getElementById(x[1]); if (n && n.getBoundingClientRect().top <= line) hit = x;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) hit = tabLinks[tabLinks.length - 1];
    if (hit === current && hit && hit[0].getAttribute('aria-current')) return;
    tabLinks.forEach(function (x) { x[0].removeAttribute('aria-current'); });
    current = hit;
    if (!hit) return;
    hit[0].setAttribute('aria-current', 'true');
    var box = $('#tabs'), r = hit[0].getBoundingClientRect(), b = box.getBoundingClientRect();
    box.scrollBy({ left: (r.left + r.width / 2) - (b.left + b.width / 2), behavior: reduce ? 'auto' : 'smooth' });
  }
  var spyQueued = false;
  window.addEventListener('scroll', function () {
    if (spyQueued) return; spyQueued = true;
    requestAnimationFrame(function () { spyQueued = false; spy(); progress(); });
  }, { passive: true });
  window.addEventListener('resize', spy);
  window.addEventListener('resize', progress);
  progress();

  /* ---------- case-study numbers count up once ---------- */
  (function () {
    if (reduce || !('IntersectionObserver' in window)) return;
    $$('.stats').forEach(function (dl) {
      var items = $$('dd', dl).map(function (dd) {
        var s = dd.textContent, m = /^(\D*)(\d+(?:\.\d+)?)(\D*)$/.exec(s);
        if (!m) return null;
        var dec = m[2].indexOf('.') > -1 ? m[2].split('.')[1].length : 0;
        dd.style.minWidth = dd.offsetWidth + 'px';
        var shown = el('span'), real = el('span', 'vh', s);
        shown.setAttribute('aria-hidden', 'true');
        dd.textContent = ''; dd.append(shown, real);
        var it = { dd: shown, s: s, pre: m[1], n: parseFloat(m[2]), dec: dec, suf: m[3] };
        shown.textContent = it.pre + (0).toFixed(dec) + it.suf;
        return it;
      }).filter(Boolean);
      if (!items.length) return;
      var io = new IntersectionObserver(function (es) {
        if (!es.some(function (e) { return e.isIntersecting; })) return;
        io.disconnect();
        var t0 = performance.now(), D = 1400;
        (function step(now) {
          var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
          items.forEach(function (it) { it.dd.textContent = k < 1 ? it.pre + (it.n * e).toFixed(it.dec) + it.suf : it.s; });
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      }, { threshold: 0.5 });
      io.observe(dl);
    });
  })();

  /* ---------- Superstar teaser: hook video and countdown ---------- */
  (function () {
    var sec = $('#superstar'); if (!sec || !('IntersectionObserver' in window)) return;
    var vid = $('#sbxVid'), num = $('#sbxNum'), done = false;
    new IntersectionObserver(function (es) { es.forEach(function (en) {
      if (reduce) return;
      if (en.isIntersecting) { if (!vid.src) vid.src = vid.getAttribute('data-src'); var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
      else vid.pause();
    }); }, { threshold: 0.3 }).observe(vid);
    new IntersectionObserver(function (es, o) { es.forEach(function (en) {
      if (!en.isIntersecting || done) return; done = true; o.disconnect(); if (reduce) return;
      var s = 5400, id = setInterval(function () { s--; var m = Math.floor(s / 60), x = s % 60;
        num.textContent = 'T-' + ('0' + m).slice(-2) + ':' + ('0' + x).slice(-2); if (s <= 5340) clearInterval(id); }, 1000);
    }); }, { threshold: 0.4 }).observe(num);
  })();

  /* ---------- branded drama: ring-pull counter and teaser ---------- */
  (function () {
    var sec = $('#branded'); if (!sec) return;
    var num = $('#tdxNum'), fill = $('#tdxFill'), vid = $('#tdxVid'), done = false;
    var fmtN = function (n) { return n < 10000 ? ('000' + n).slice(-4) : '10,000'; };
    function count() {
      if (done) return; done = true;
      if (reduce) { num.textContent = fmtN(10000); fill.style.width = '100%'; return; }
      var t0 = performance.now(), D = 2600;
      (function step(now) { var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
        num.textContent = fmtN(Math.max(1, Math.round(e * 10000))); fill.style.width = (e * 100) + '%';
        if (k < 1) requestAnimationFrame(step); })(t0);
    }
    if (!('IntersectionObserver' in window)) { count(); return; }
    new IntersectionObserver(function (es, o) { es.forEach(function (en) { if (en.isIntersecting) { count(); o.disconnect(); } }); }, { threshold: 0.35 }).observe($('.tdx-jar', sec));
    new IntersectionObserver(function (es) { es.forEach(function (en) {
      if (reduce) return;
      if (en.isIntersecting) { if (!vid.src) vid.src = vid.getAttribute('data-src'); var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
      else vid.pause();
    }); }, { threshold: 0.3 }).observe(vid);
  })();

  /* ---------- language ---------- */
  function applyText() {
    curHide();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach(function (n) { var v = t(n.getAttribute('data-t')); if (typeof v === 'string') n.textContent = v; });
    if (!canHover) { var sp = $('[data-t="selP"]'); if (sp) sp.textContent = t('selPTouch'); }
    $('#lang').textContent = t('lang');
    renderSelected(); renderSections(); renderTabs();
  }
  $('#lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'ar' : 'en';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    applyText();
  });

  applyText();
  var m = /^#p\/(.+)$/.exec(location.hash); if (m && byId[m[1]]) openProject(m[1], 0);
})();
