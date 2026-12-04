/* content.js — every visible string of the site, in Kazakh, Russian and English.
   Keys and order must be identical in all three languages (checked by tests/check.mjs).
   Facts are supplied by the author only. "TODO:" marks a fact still to be provided;
   the release check fails while any TODO remains. */
window.SITE_CONFIG = {
  // Contact address is split so it never appears as plain text in the page source.
  emailUser: "almass11dd",
  emailDomain: "gmail.com",
  github: "https://github.com/ialmasss",
  linkedin: ""
};

window.SITE_CONTENT = {
  /* ======================================================================
     ҚАЗАҚША
     ====================================================================== */
  kk: {
    site: { name: "Алмас Жақсыбай", role: "ҚБТУ, Ақпараттық жүйелер", initials: "АЖ" },
    ui: {
      skip: "Негізгі мазмұнға өту",
      navLabel: "Негізгі мәзір",
      langLabel: "Тілді таңдау",
      menu: "Мәзір",
      external: "(жаңа бетте ашылады)",
      filterAll: "Барлығы",
      filterLabel: "Санат бойынша сүзу"
    },
    nav: {
      home: "Басты бет",
      education: "Білім",
      portfolio: "Портфолио",
      activities: "Белсенділік",
      plans: "Жоспарлар",
      contact: "Байланыс"
    },
    footer: { note: "ТСӨЖ №1 аясында жасалған", privacy: "Құпиялылық" },
    meta: {
      home: { title: "Алмас Жақсыбай — ҚБТУ, Ақпараттық жүйелер", description: "Алмас Жақсыбайдың жеке сайты: ҚБТУ-дағы білімі, жобалары, қызығушылықтары және жоспарлары." },
      education: { title: "Білім — Алмас Жақсыбай", description: "ҚБТУ, SITE, «Ақпараттық жүйелер» мамандығы және Ақтаудағы №13 гимназия." },
      portfolio: { title: "Портфолио — Алмас Жақсыбай", description: "ҚБТУ-да өткен пәндер, Java және Spring Boot жобалары, дағдылар." },
      activities: { title: "Белсенділік — Алмас Жақсыбай", description: "Хоббилер, жетістіктер және сабақтан тыс іс-шаралар." },
      plans: { title: "Жоспарлар — Алмас Жақсыбай", description: "Шетелде магистратура және бағдарламалық инженер мансабы." },
      contact: { title: "Байланыс — Алмас Жақсыбай", description: "Байланыс формасы, GitHub және құпиялылық туралы мәлімдеме." },
      notfound: { title: "404 — Бет табылмады", description: "Сұралған бет табылмады." }
    },
    home: {
      eyebrow: "Сәлем, мен —",
      title: "Алмас Жақсыбай",
      lead: "ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша оқимын. Java және Spring Boot арқылы бэкенд-қосымшалар жасаймын.",
      ctaPrimary: "Жобаларды көру",
      ctaSecondary: "Хабарласу",
      tags: { items: ["ҚБТУ · SITE", "Ақпараттық жүйелер", "Java · Spring Boot", "Ақтау → Алматы"] },
      stats: {
        heading: "Қысқаша сандармен",
        items: [{ value: "21", label: "ҚБТУ-дағы пән" }, { value: "3", label: "таңдаулы жоба" }, { value: "11", label: "дағды мен технология" }, { value: "3", label: "сайт тілі" }]
      },
      aboutHeading: "Мен туралы",
      about: "Ақтаудағы №13 гимназияны «Алтын белгі» белгісімен бітірдім. Қазір Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығы бойынша оқимын. Жобаларымның көбі — Java және Spring Boot негізіндегі бэкенд-сервистер: нақты уақыттағы чат және жұмысқа өтінімдерді бақылау жүйесі. Бос уақытымда футбол ойнаймын және кітап оқимын. Мақсатым — шетелде магистратурада оқу және бағдарламалық инженер болып жұмыс істеу.",
      explore: {
        heading: "Сайт бойынша",
        items: [
          { title: "Білім", text: "ҚБТУ, мамандығым және мектебім.", href: "education.html" },
          { title: "Портфолио", text: "Өткен пәндер мен жобалар.", href: "portfolio.html" },
          { title: "Белсенділік", text: "Хоббилер мен жетістіктер.", href: "activities.html" },
          { title: "Жоспарлар", text: "Келесі қадамдарым.", href: "plans.html" }
        ]
      }
    },
    education: {
      eyebrow: "Білім",
      title: "Қайда оқимын",
      lead: "Университет, мамандық және бұрынғы мектебім.",
      timeline: {
        heading: "Хронология",
        items: [
          { meta: "Қазір", title: "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы", text: "Ақпараттық технологиялар және инженерия мектебі (SITE), «Ақпараттық жүйелер» мамандығы." },
          { meta: "ҚБТУ-ға дейін", title: "Ақтау қаласының №13 гимназиясы", text: "Гимназияны «Алтын белгі» белгісімен бітірдім." }
        ]
      },
      facts: {
        heading: "Қысқаша",
        items: [
          { label: "Университет", value: "ҚБТУ" },
          { label: "Факультет", value: "SITE — Ақпараттық технологиялар және инженерия мектебі" },
          { label: "Мамандық", value: "Ақпараттық жүйелер" },
          { label: "Қала", value: "Алматы" }
        ]
      }
    },
    portfolio: {
      eyebrow: "Портфолио",
      title: "Пәндер мен жобалар",
      lead: "ҚБТУ-да өткен пәндерім және дағдыларымды көрсететін жобалар.",
      subjects: {
        heading: "Өткен пәндер",
        items: [
          { meta: "Математика", title: "Математикалық талдау 1", text: "Бір айнымалы функцияның шектері, туындылары мен интегралдары және олардың қолданылуы." },
          { meta: "Жүйелер", title: "Ақпараттық-коммуникациялық технологиялар", text: "Компьютерлік жүйелердің, желілердің, интернеттің және цифрлық құралдардың негіздері." },
          { meta: "Математика", title: "Инженерлерге арналған сызықтық алгебра", text: "Матрицалар, сызықтық теңдеулер жүйелері, векторлық кеңістіктер және меншікті мәндер." },
          { meta: "Бағдарламалау", title: "Бағдарламалау негіздері I", text: "Алғашқы бағдарламалау курсы: айнымалылар, шарттар мен циклдер, функциялар және есеп шығару." },
          { meta: "Математика", title: "Математикалық талдау 2", text: "Интегралдау әдістері, қатарлар және көп айнымалы функциялар." },
          { meta: "Математика", title: "Дискретті құрылымдар", text: "Логика, жиындар, қатынастар, комбинаторика және графтар — информатиканың математикалық негізі." },
          { meta: "Бағдарламалау", title: "Бағдарламалау негіздері II", text: "Бағдарламалауды жалғастыру: деректер құрылымдары, файлдар, модульдер және шағын қосымшалар." },
          { meta: "Бағдарламалау", title: "Алгоритмдер және деректер құрылымдары", text: "Классикалық деректер құрылымдары мен алгоритмдер және олардың күрделілігін талдау." },
          { meta: "Жүйелер", title: "Компьютер архитектурасы", text: "Процессор, жад және енгізу-шығару қалай жұмыс істейді: логикалық схемалардан ассемблерге дейін." },
          { meta: "Ақпараттық жүйелер", title: "Деректер қорлары", text: "Реляциялық модельдеу, SQL, нормализация және транзакциялар." },
          { meta: "Математика", title: "Статистика", text: "Ықтималдық, үлестірімдер, бағалау және деректерді талдауға арналған гипотезаларды тексеру." },
          { meta: "Жүйелер", title: "IT инфрақұрылымы және компьютерлік желілер", text: "Желі модельдері, хаттамалар, адрестеу және IT қызметтерінің инфрақұрылымы." },
          { meta: "Бағдарламалау", title: "Жасанды интеллект: негіздері және қолданылуы (Huawei AI негізінде)", text: "Машиналық және терең оқыту негіздері, Huawei AI оқу бағдарламасы бойынша." },
          { meta: "Бағдарламалау", title: "Объектіге бағытталған бағдарламалау және жобалау", text: "Java тіліндегі кластар, мұрагерлік, полиморфизм, жобалау принциптері мен үлгілері." },
          { meta: "Бағдарламалау", title: "Веб-әзірлеу", text: "Веб-қосымшалардың фронтенді мен бэкенді: HTML, CSS, TypeScript және фреймворктер." },
          { meta: "Бағдарламалау", title: "Backend фреймворк: Spring", text: "Spring Boot арқылы REST сервистерін құру: қауіпсіздік, JPA арқылы деректермен жұмыс, тестілеу." },
          { meta: "Ақпараттық жүйелер", title: "Ақпараттық жүйелер негіздері", text: "Ақпараттық жүйелер ұйымдарға қалай көмектеседі: құрамдас бөліктері, түрлері және өмірлік циклі." },
          { meta: "Жүйелер", title: "Киберқауіпсіздік негіздері", text: "Қауіптер, криптография негіздері, аутентификация және қауіпсіз тәжірибелер." },
          { meta: "Ақпараттық жүйелер", title: "Ақпараттық жүйелерге арналған бизнес негіздері", text: "Ақпараттық жүйелер қызмет ететін бизнес-процестер, менеджмент және экономика." },
          { meta: "Бағдарламалау", title: "Flutter-мен мобильді қосымшалар әзірлеу 1", text: "Flutter және Dart арқылы кросс-платформалық мобильді қосымшалар: виджеттер, макеттер, навигация және күй." },
          { meta: "Ағымдағы семестр", title: "Бағдарламалық қамтамасыз ету инженериясы", text: "Талаптар, жобалау, UML, тестілеу және іске қосу — осы сайт сол курстың жобасы." }
        ]
      },
      projects: {
        heading: "Жобалар",
        items: [
          { meta: "Java 21 · Spring Boot · WebSocket · Redis · Docker", title: "Нақты уақыттағы чат", text: "Жеке және топтық чаттар, онлайн-мәртебе, «жазып жатыр…» индикаторы және оқылғаны туралы белгі. Redis Pub/Sub бірнеше бэкенд-инстанстың хабарламаларды бірге жеткізуіне мүмкіндік береді.", href: "https://github.com/ialmasss/real-time-app", linkText: "GitHub" },
          { meta: "Java 21 · Spring Boot · PostgreSQL · JWT", title: "JobFlow", text: "Жұмысқа өтінімдерді мәртебе бойынша бақылауға арналған REST API: JWT арқылы кіру, әр пайдаланушының деректерін оқшаулау, валидация, Flyway миграциялары және unit-тесттер.", href: "https://github.com/ialmasss/jobflow", linkText: "GitHub" },
          { meta: "HTML · CSS · JavaScript", title: "Осы жеке сайт", text: "Үш тілді, адаптивті сайт; талаптардан бастап InfinityFree-ге шығаруға дейін құжатталған.", href: "https://github.com/ialmasss/personal-website", linkText: "Бастапқы код" }
        ]
      },
      skills: {
        heading: "Дағдылар",
        items: ["Java", "Spring Boot", "PostgreSQL / SQL", "Redis", "Docker", "WebSocket", "Python", "TypeScript", "HTML / CSS / JavaScript", "Flutter", "Git"]
      }
    },
    activities: {
      eyebrow: "Белсенділік",
      title: "Оқудан тыс",
      lead: "Бос уақытымда немен айналысамын.",
      hobbies: {
        heading: "Хоббилер",
        items: [
          { title: "Футбол", text: "Футбол ойнағанды ұнатамын — ол белсенді болуға және командада ойнауға үйретеді." },
          { title: "Кітап оқу", text: "Бос уақытымда кітап оқимын." }
        ]
      },
      achievements: {
        heading: "Жетістіктер",
        items: ["«Алтын белгі» — мектепті үздік бітіргені үшін берілетін мемлекеттік белгі (№13 гимназия, Ақтау)."]
      },
      extracurricular: {
        heading: "Сабақтан тыс іс-шаралар",
        items: [
          { meta: "GitHub", title: "Жеке жобалар", text: "Жобаларымды GitHub-қа жариялаймын және іске қосамын: нақты уақыттағы чаттың ашық демо-нұсқасы бар." }
        ]
      }
    },
    plans: {
      eyebrow: "Жоспарлар",
      title: "Келесі қадамдар",
      lead: "Жақын және алыс болашаққа арналған оқу және мансап мақсаттарым.",
      short: {
        heading: "Жақын болашақ",
        items: [
          { meta: "Қазір", title: "«Ақпараттық жүйелер» бакалавриатын аяқтау", text: "ҚБТУ-дағы бағдарламаны аяқтап, портфолиоға бэкенд-жобалар жасауды жалғастыру." },
          { meta: "Магистратураға дайындық", title: "Шетелдік университеттерге құжат тапсыруға дайындалу", text: "Еуропа немесе АҚШ университеттеріне тапсыру үшін күшті портфолио жинау." }
        ]
      },
      long: {
        heading: "Алыс болашақ",
        items: [
          { meta: "Бакалавриаттан кейін", title: "Шетелде магистратура", text: "Еуропа немесе АҚШ университетінде магистр дәрежесін алу." },
          { meta: "Мансап", title: "Ірі компанияда бағдарламалық инженер", text: "Ірі технологиялық компанияда көптеген адамдар пайдаланатын жүйелерді жасайтын бағдарламалық инженер болып жұмыс істеу." }
        ]
      }
    },
    contact: {
      eyebrow: "Байланыс",
      title: "Хабарласу",
      lead: "Оқу, жоба немесе тағылымдама туралы жазыңыз — жауап беремін.",
      formHeading: "Хабарлама жіберу",
      form: { name: "Атыңыз", email: "Электрондық поштаңыз", message: "Хабарлама", submit: "Жіберу" },
      errors: {
        nameRequired: "Атыңызды енгізіңіз (кемінде 2 таңба).",
        emailInvalid: "Дұрыс электрондық пошта енгізіңіз, мысалы name@example.com.",
        messageShort: "Хабарлама кемінде 10 таңбадан тұруы керек.",
        tooLong: "Мәтін тым ұзын."
      },
      success: "Пошта бағдарламаңыз ашылуы керек — хабарламаны сол жерден жіберіңіз. Ештеңе ашылмаса, «Поштаны көрсету» батырмасын басыңыз.",
      subject: "Сайттан хабарлама",
      showEmail: "Поштаны көрсету",
      links: {
        heading: "Сілтемелер",
        items: [
          { label: "GitHub", href: "github", icon: "github" }
        ]
      },
      privacy: {
        heading: "Құпиялылық туралы мәлімдеме",
        items: [
          "Бұл сайт cookie, аналитика немесе трекер қолданбайды.",
          "Браузерде тек таңдалған тіл сақталады (localStorage).",
          "Байланыс формасы деректерді серверге жібермейді: ол сіздің пошта бағдарламаңызды ашады.",
          "Сайтта телефон нөмірі, мекенжай, бағалар немесе құжаттар жарияланбайды."
        ]
      }
    },
    notfound: {
      eyebrow: "Қате 404",
      title: "Бет табылмады",
      lead: "Сілтеме ескірген немесе қате терілген болуы мүмкін. Мәзірді пайдаланыңыз немесе басты бетке оралыңыз.",
      home: "Басты бетке"
    }
  },

  /* ======================================================================
     РУССКИЙ
     ====================================================================== */
  ru: {
    site: { name: "Алмас Жаксыбай", role: "КБТУ, Информационные системы", initials: "АЖ" },
    ui: {
      skip: "Перейти к содержимому",
      navLabel: "Главное меню",
      langLabel: "Выбор языка",
      menu: "Меню",
      external: "(откроется в новой вкладке)",
      filterAll: "Все",
      filterLabel: "Фильтр по категории"
    },
    nav: {
      home: "Главная",
      education: "Образование",
      portfolio: "Портфолио",
      activities: "Активности",
      plans: "Планы",
      contact: "Контакты"
    },
    footer: { note: "сделано в рамках СРСП №1", privacy: "Конфиденциальность" },
    meta: {
      home: { title: "Алмас Жаксыбай — КБТУ, Информационные системы", description: "Личный сайт Алмаса Жаксыбая: учёба в КБТУ, проекты, интересы и планы." },
      education: { title: "Образование — Алмас Жаксыбай", description: "КБТУ, SITE, специальность «Информационные системы» и гимназия №13 г. Актау." },
      portfolio: { title: "Портфолио — Алмас Жаксыбай", description: "Пройденные в КБТУ дисциплины, проекты на Java и Spring Boot, навыки." },
      activities: { title: "Активности — Алмас Жаксыбай", description: "Хобби, достижения и внеучебная деятельность." },
      plans: { title: "Планы — Алмас Жаксыбай", description: "Магистратура за рубежом и карьера инженера-программиста." },
      contact: { title: "Контакты — Алмас Жаксыбай", description: "Форма обратной связи, GitHub и заявление о конфиденциальности." },
      notfound: { title: "404 — Страница не найдена", description: "Запрошенная страница не найдена." }
    },
    home: {
      eyebrow: "Привет, я —",
      title: "Алмас Жаксыбай",
      lead: "Учусь в КБТУ на специальности «Информационные системы». Создаю бэкенд-приложения на Java и Spring Boot.",
      ctaPrimary: "Смотреть проекты",
      ctaSecondary: "Связаться",
      tags: { items: ["КБТУ · SITE", "Информационные системы", "Java · Spring Boot", "Актау → Алматы"] },
      stats: {
        heading: "Коротко в цифрах",
        items: [{ value: "21", label: "дисциплина в КБТУ" }, { value: "3", label: "избранных проекта" }, { value: "11", label: "навыков и технологий" }, { value: "3", label: "языка сайта" }]
      },
      aboutHeading: "Обо мне",
      about: "За плечами — гимназия №13 в Актау и знак «Алтын белгі». Сейчас учусь в Казахстанско-Британском техническом университете, в Школе информационных технологий и инженерии (SITE), на специальности «Информационные системы». Большинство моих проектов — бэкенд-сервисы на Java и Spring Boot: чат в реальном времени и трекер откликов на вакансии. В свободное время играю в футбол и читаю книги. Цель — магистратура за рубежом и работа инженером-программистом.",
      explore: {
        heading: "По сайту",
        items: [
          { title: "Образование", text: "КБТУ, моя специальность и школа.", href: "education.html" },
          { title: "Портфолио", text: "Пройденные дисциплины и проекты.", href: "portfolio.html" },
          { title: "Активности", text: "Хобби и достижения.", href: "activities.html" },
          { title: "Планы", text: "Мои следующие шаги.", href: "plans.html" }
        ]
      }
    },
    education: {
      eyebrow: "Образование",
      title: "Где я учусь",
      lead: "Университет, специальность и моя предыдущая школа.",
      timeline: {
        heading: "Хронология",
        items: [
          { meta: "Сейчас", title: "Казахстанско-Британский технический университет (КБТУ), Алматы", text: "Школа информационных технологий и инженерии (SITE), специальность «Информационные системы»." },
          { meta: "До КБТУ", title: "Гимназия №13, г. Актау", text: "Гимназия окончена со знаком «Алтын белгі»." }
        ]
      },
      facts: {
        heading: "Кратко",
        items: [
          { label: "Университет", value: "КБТУ" },
          { label: "Факультет", value: "SITE — Школа информационных технологий и инженерии" },
          { label: "Специальность", value: "Информационные системы" },
          { label: "Город", value: "Алматы" }
        ]
      }
    },
    portfolio: {
      eyebrow: "Портфолио",
      title: "Дисциплины и проекты",
      lead: "Дисциплины, пройденные в КБТУ, и проекты, которые показывают мои навыки.",
      subjects: {
        heading: "Пройденные дисциплины",
        items: [
          { meta: "Математика", title: "Математический анализ 1", text: "Пределы, производные и интегралы функций одной переменной и их применение." },
          { meta: "Системы", title: "Информационно-коммуникационные технологии", text: "Основы компьютерных систем, сетей, интернета и цифровых инструментов." },
          { meta: "Математика", title: "Линейная алгебра для инженеров", text: "Матрицы, системы линейных уравнений, векторные пространства и собственные значения." },
          { meta: "Программирование", title: "Основы программирования I", text: "Первый курс программирования: переменные, условия и циклы, функции и решение задач." },
          { meta: "Математика", title: "Математический анализ 2", text: "Методы интегрирования, ряды и функции нескольких переменных." },
          { meta: "Математика", title: "Дискретные структуры", text: "Логика, множества, отношения, комбинаторика и графы — математическая основа информатики." },
          { meta: "Программирование", title: "Основы программирования II", text: "Продолжение курса: структуры данных, работа с файлами, модули и небольшие приложения." },
          { meta: "Программирование", title: "Алгоритмы и структуры данных", text: "Классические структуры данных и алгоритмы, анализ их сложности." },
          { meta: "Системы", title: "Архитектура компьютера", text: "Как работают процессор, память и ввод-вывод: от логических схем до ассемблера." },
          { meta: "Информационные системы", title: "Базы данных", text: "Реляционное моделирование, SQL, нормализация и транзакции." },
          { meta: "Математика", title: "Статистика", text: "Вероятность, распределения, оценивание и проверка гипотез для анализа данных." },
          { meta: "Системы", title: "ИТ-инфраструктура и компьютерные сети", text: "Сетевые модели, протоколы, адресация и инфраструктура ИТ-сервисов." },
          { meta: "Программирование", title: "Искусственный интеллект: основы и применение (на базе Huawei AI)", text: "Основы машинного и глубокого обучения по программе Huawei AI." },
          { meta: "Программирование", title: "Объектно-ориентированное программирование и проектирование", text: "Классы, наследование, полиморфизм, принципы и паттерны проектирования на Java." },
          { meta: "Программирование", title: "Веб-разработка", text: "Фронтенд и бэкенд веб-приложений: HTML, CSS, TypeScript и фреймворки." },
          { meta: "Программирование", title: "Backend-фреймворк: Spring", text: "Создание REST-сервисов на Spring Boot: безопасность, работа с данными через JPA, тестирование." },
          { meta: "Информационные системы", title: "Основы информационных систем", text: "Как информационные системы поддерживают организации: компоненты, виды и жизненный цикл." },
          { meta: "Системы", title: "Основы кибербезопасности", text: "Угрозы, основы криптографии, аутентификация и безопасные практики." },
          { meta: "Информационные системы", title: "Основы бизнеса для информационных систем", text: "Бизнес-процессы, менеджмент и экономика, которым служат информационные системы." },
          { meta: "Программирование", title: "Разработка мобильных приложений на Flutter 1", text: "Кроссплатформенные мобильные приложения на Flutter и Dart: виджеты, вёрстка, навигация и состояние." },
          { meta: "Текущий семестр", title: "Программная инженерия (Software Engineering)", text: "Требования, проектирование, UML, тестирование и запуск — этот сайт является проектом курса." }
        ]
      },
      projects: {
        heading: "Проекты",
        items: [
          { meta: "Java 21 · Spring Boot · WebSocket · Redis · Docker", title: "Чат в реальном времени", text: "Личные и групповые чаты, статус «в сети», индикатор «печатает…» и отметки о прочтении. Redis Pub/Sub позволяет нескольким экземплярам бэкенда доставлять сообщения совместно.", href: "https://github.com/ialmasss/real-time-app", linkText: "GitHub" },
          { meta: "Java 21 · Spring Boot · PostgreSQL · JWT", title: "JobFlow", text: "REST API для отслеживания откликов на вакансии по статусам: вход через JWT, изоляция данных каждого пользователя, валидация, миграции Flyway и unit-тесты.", href: "https://github.com/ialmasss/jobflow", linkText: "GitHub" },
          { meta: "HTML · CSS · JavaScript", title: "Этот личный сайт", text: "Трёхъязычный адаптивный сайт; задокументирован от требований до публикации на InfinityFree.", href: "https://github.com/ialmasss/personal-website", linkText: "Исходный код" }
        ]
      },
      skills: {
        heading: "Навыки",
        items: ["Java", "Spring Boot", "PostgreSQL / SQL", "Redis", "Docker", "WebSocket", "Python", "TypeScript", "HTML / CSS / JavaScript", "Flutter", "Git"]
      }
    },
    activities: {
      eyebrow: "Активности",
      title: "Вне учёбы",
      lead: "Чем я занимаюсь в свободное время.",
      hobbies: {
        heading: "Хобби",
        items: [
          { title: "Футбол", text: "Люблю играть в футбол — он помогает оставаться активным и учит играть в команде." },
          { title: "Чтение", text: "В свободное время читаю книги." }
        ]
      },
      achievements: {
        heading: "Достижения",
        items: ["«Алтын белгі» — государственный знак за отличное окончание школы (гимназия №13, Актау)."]
      },
      extracurricular: {
        heading: "Внеучебная деятельность",
        items: [
          { meta: "GitHub", title: "Личные проекты", text: "Публикую проекты на GitHub и развёртываю их: у чата в реальном времени есть публичное демо." }
        ]
      }
    },
    plans: {
      eyebrow: "Планы",
      title: "Следующие шаги",
      lead: "Мои учебные и карьерные цели на ближайшее и далёкое будущее.",
      short: {
        heading: "Ближайшие планы",
        items: [
          { meta: "Сейчас", title: "Завершить бакалавриат по «Информационным системам»", text: "Закончить программу в КБТУ и продолжать создавать бэкенд-проекты для портфолио." },
          { meta: "Подготовка к магистратуре", title: "Подготовиться к поступлению в зарубежный университет", text: "Собрать сильное портфолио для поступления в университеты Европы или США." }
        ]
      },
      long: {
        heading: "Долгосрочные планы",
        items: [
          { meta: "После бакалавриата", title: "Магистратура за рубежом", text: "Получить степень магистра в университете Европы или США." },
          { meta: "Карьера", title: "Инженер-программист в крупной компании", text: "Работать инженером-программистом в крупной технологической компании и создавать системы, которыми пользуется много людей." }
        ]
      }
    },
    contact: {
      eyebrow: "Контакты",
      title: "Связаться со мной",
      lead: "Напишите об учёбе, проекте или стажировке — я отвечу.",
      formHeading: "Отправить сообщение",
      form: { name: "Ваше имя", email: "Ваш e-mail", message: "Сообщение", submit: "Отправить" },
      errors: {
        nameRequired: "Введите имя (не менее 2 символов).",
        emailInvalid: "Введите корректный e-mail, например name@example.com.",
        messageShort: "Сообщение должно содержать не менее 10 символов.",
        tooLong: "Текст слишком длинный."
      },
      success: "Сейчас должна открыться ваша почтовая программа — отправьте сообщение оттуда. Если ничего не произошло, нажмите «Показать e-mail».",
      subject: "Сообщение с сайта",
      showEmail: "Показать e-mail",
      links: {
        heading: "Ссылки",
        items: [
          { label: "GitHub", href: "github", icon: "github" }
        ]
      },
      privacy: {
        heading: "Заявление о конфиденциальности",
        items: [
          "Сайт не использует cookie, аналитику или трекеры.",
          "В браузере сохраняется только выбранный язык (localStorage).",
          "Форма не отправляет данные на сервер: она открывает вашу почтовую программу.",
          "На сайте не публикуются номер телефона, адрес, оценки или документы."
        ]
      }
    },
    notfound: {
      eyebrow: "Ошибка 404",
      title: "Страница не найдена",
      lead: "Возможно, ссылка устарела или адрес набран с ошибкой. Воспользуйтесь меню или вернитесь на главную.",
      home: "На главную"
    }
  },

  /* ======================================================================
     ENGLISH
     ====================================================================== */
  en: {
    site: { name: "Almas Zhaksybay", role: "KBTU, Information Systems", initials: "AZ" },
    ui: {
      skip: "Skip to content",
      navLabel: "Main menu",
      langLabel: "Choose language",
      menu: "Menu",
      external: "(opens in a new tab)",
      filterAll: "All",
      filterLabel: "Filter by category"
    },
    nav: {
      home: "Home",
      education: "Education",
      portfolio: "Portfolio",
      activities: "Activities",
      plans: "Plans",
      contact: "Contact"
    },
    footer: { note: "built for TSIS #01", privacy: "Privacy" },
    meta: {
      home: { title: "Almas Zhaksybay — KBTU, Information Systems", description: "Personal website of Almas Zhaksybay: studies at KBTU, projects, interests and plans." },
      education: { title: "Education — Almas Zhaksybay", description: "KBTU, SITE, Information Systems major and Gymnasium No. 13 in Aktau." },
      portfolio: { title: "Portfolio — Almas Zhaksybay", description: "Subjects completed at KBTU, Java and Spring Boot projects, skills." },
      activities: { title: "Activities — Almas Zhaksybay", description: "Hobbies, achievements and extracurricular activities." },
      plans: { title: "Plans — Almas Zhaksybay", description: "A master's degree abroad and a career as a software engineer." },
      contact: { title: "Contact — Almas Zhaksybay", description: "Contact form, GitHub and privacy statement." },
      notfound: { title: "404 — Page not found", description: "The requested page was not found." }
    },
    home: {
      eyebrow: "Hi, I'm",
      title: "Almas Zhaksybay",
      lead: "Information Systems student at KBTU. I build backend applications with Java and Spring Boot.",
      ctaPrimary: "See my projects",
      ctaSecondary: "Get in touch",
      tags: { items: ["KBTU · SITE", "Information Systems", "Java · Spring Boot", "Aktau → Almaty"] },
      stats: {
        heading: "In numbers",
        items: [{ value: "21", label: "courses at KBTU" }, { value: "3", label: "featured projects" }, { value: "11", label: "skills and tools" }, { value: "3", label: "site languages" }]
      },
      aboutHeading: "About me",
      about: "I graduated from Gymnasium No. 13 in Aktau with the Altyn Belgi award. Now I study Information Systems at the School of Information Technology and Engineering (SITE) of the Kazakh-British Technical University. Most of my projects are backend services in Java and Spring Boot — a real-time chat and a job application tracker. In my free time I play football and read books. My goal is a master's degree abroad and a career as a software engineer.",
      explore: {
        heading: "Explore",
        items: [
          { title: "Education", text: "KBTU, my major and my school.", href: "education.html" },
          { title: "Portfolio", text: "Completed subjects and projects.", href: "portfolio.html" },
          { title: "Activities", text: "Hobbies and achievements.", href: "activities.html" },
          { title: "Plans", text: "What I am working towards.", href: "plans.html" }
        ]
      }
    },
    education: {
      eyebrow: "Education",
      title: "Where I study",
      lead: "My university, my major and the school I came from.",
      timeline: {
        heading: "Timeline",
        items: [
          { meta: "Now", title: "Kazakh-British Technical University (KBTU), Almaty", text: "School of Information Technology and Engineering (SITE), Information Systems major." },
          { meta: "Before KBTU", title: "Gymnasium No. 13, Aktau", text: "Graduated with the Altyn Belgi award." }
        ]
      },
      facts: {
        heading: "At a glance",
        items: [
          { label: "University", value: "KBTU" },
          { label: "School", value: "SITE — School of Information Technology and Engineering" },
          { label: "Major", value: "Information Systems" },
          { label: "City", value: "Almaty" }
        ]
      }
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Subjects and projects",
      lead: "Courses I have completed at KBTU and projects that show what I can build.",
      subjects: {
        heading: "Completed subjects",
        items: [
          { meta: "Mathematics", title: "Calculus 1", text: "Limits, derivatives and integrals of single-variable functions and their applications." },
          { meta: "Systems", title: "Information and Communication Technologies", text: "Basics of computer systems, networks, the internet and digital tools." },
          { meta: "Mathematics", title: "Linear Algebra for Engineers", text: "Matrices, systems of linear equations, vector spaces and eigenvalues." },
          { meta: "Programming", title: "Programming Principles I", text: "A first programming course: variables, conditions and loops, functions and problem solving." },
          { meta: "Mathematics", title: "Calculus 2", text: "Integration techniques, series and functions of several variables." },
          { meta: "Mathematics", title: "Discrete Structures", text: "Logic, sets, relations, combinatorics and graphs — the mathematics behind computing." },
          { meta: "Programming", title: "Programming Principles II", text: "Continued programming: data structures, files, modules and small applications." },
          { meta: "Programming", title: "Algorithms and Data Structures", text: "Classic data structures and algorithms, and analysing their complexity." },
          { meta: "Systems", title: "Computer Architecture", text: "How processors, memory and I/O work, from logic circuits to assembly." },
          { meta: "Information systems", title: "Databases", text: "Relational modelling, SQL, normalisation and transactions." },
          { meta: "Mathematics", title: "Statistics", text: "Probability, distributions, estimation and hypothesis testing for data analysis." },
          { meta: "Systems", title: "IT Infrastructure and Computer Networks", text: "Network models, protocols, addressing and the infrastructure behind IT services." },
          { meta: "Programming", title: "Artificial Intelligence: Fundamentals and Applications (Based on Huawei AI)", text: "Fundamentals of machine learning and deep learning, following the Huawei AI curriculum." },
          { meta: "Programming", title: "Object-Oriented Programming and Design", text: "Classes, inheritance, polymorphism, design principles and patterns in Java." },
          { meta: "Programming", title: "Web Development", text: "Front-end and back-end of web applications: HTML, CSS, TypeScript and frameworks." },
          { meta: "Programming", title: "Backend Framework: Spring", text: "Building REST services with Spring Boot: security, data access with JPA and testing." },
          { meta: "Information systems", title: "Basics of Information Systems", text: "How information systems support organisations: components, types and life cycle." },
          { meta: "Systems", title: "Cyber Security Fundamentals", text: "Threats, cryptography basics, authentication and secure practices." },
          { meta: "Information systems", title: "Fundamentals of Business for Information Systems", text: "The business processes, management and economics that information systems serve." },
          { meta: "Programming", title: "Mobile Application Development with Flutter 1", text: "Cross-platform mobile apps with Flutter and Dart: widgets, layouts, navigation and state." },
          { meta: "Current semester", title: "Software Engineering", text: "Requirements, design, UML, testing and launch — this website is the course project." }
        ]
      },
      projects: {
        heading: "Projects",
        items: [
          { meta: "Java 21 · Spring Boot · WebSocket · Redis · Docker", title: "Real-time chat", text: "One-to-one and group chats with online presence, a typing indicator and read receipts. Redis Pub/Sub lets several backend instances deliver messages together.", href: "https://github.com/ialmasss/real-time-app", linkText: "GitHub" },
          { meta: "Java 21 · Spring Boot · PostgreSQL · JWT", title: "JobFlow", text: "A REST API for tracking job applications by status: JWT login, per-user data isolation, validation, Flyway migrations and unit tests.", href: "https://github.com/ialmasss/jobflow", linkText: "GitHub" },
          { meta: "HTML · CSS · JavaScript", title: "This personal website", text: "A trilingual, responsive site documented from requirements to launch on InfinityFree.", href: "https://github.com/ialmasss/personal-website", linkText: "Source code" }
        ]
      },
      skills: {
        heading: "Skills",
        items: ["Java", "Spring Boot", "PostgreSQL / SQL", "Redis", "Docker", "WebSocket", "Python", "TypeScript", "HTML / CSS / JavaScript", "Flutter", "Git"]
      }
    },
    activities: {
      eyebrow: "Activities",
      title: "Beyond the classroom",
      lead: "What I do in my free time.",
      hobbies: {
        heading: "Hobbies",
        items: [
          { title: "Football", text: "I enjoy playing football — it keeps me active and teaches teamwork." },
          { title: "Reading", text: "I read books in my free time." }
        ]
      },
      achievements: {
        heading: "Achievements",
        items: ["Altyn Belgi — Kazakhstan's national award for graduating from school with excellent results (Gymnasium No. 13, Aktau)."]
      },
      extracurricular: {
        heading: "Extracurricular activities",
        items: [
          { meta: "GitHub", title: "Personal projects", text: "I publish my projects on GitHub and deploy them: the real-time chat has a public live demo." }
        ]
      }
    },
    plans: {
      eyebrow: "Plans",
      title: "What comes next",
      lead: "My study and career goals for the near and the more distant future.",
      short: {
        heading: "Near term",
        items: [
          { meta: "Now", title: "Finish my bachelor's degree in Information Systems", text: "Complete the programme at KBTU and keep building backend projects for my portfolio." },
          { meta: "Master's preparation", title: "Prepare to apply to universities abroad", text: "Build a strong portfolio for applications to universities in Europe or the USA." }
        ]
      },
      long: {
        heading: "Long term",
        items: [
          { meta: "After my bachelor's", title: "A master's degree abroad", text: "Earn a master's degree at a university in Europe or the USA." },
          { meta: "Career", title: "Software engineer at a big company", text: "Work as a software engineer at a large technology company, building systems that many people use." }
        ]
      }
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in touch",
      lead: "Write to me about studies, a project or an internship — I will reply.",
      formHeading: "Send a message",
      form: { name: "Your name", email: "Your e-mail", message: "Message", submit: "Send" },
      errors: {
        nameRequired: "Please enter your name (at least 2 characters).",
        emailInvalid: "Please enter a valid e-mail, e.g. name@example.com.",
        messageShort: "The message must be at least 10 characters long.",
        tooLong: "The text is too long."
      },
      success: "Your mail app should open now — send the message from there. If nothing happened, use “Show e-mail”.",
      subject: "Message from website",
      showEmail: "Show e-mail",
      links: {
        heading: "Links",
        items: [
          { label: "GitHub", href: "github", icon: "github" }
        ]
      },
      privacy: {
        heading: "Privacy statement",
        items: [
          "This website uses no cookies, analytics or trackers.",
          "Only your chosen language is stored in your browser (localStorage).",
          "The contact form sends nothing to a server: it opens your own mail app.",
          "No phone number, address, grades or documents are published here."
        ]
      }
    },
    notfound: {
      eyebrow: "Error 404",
      title: "Page not found",
      lead: "The link may be outdated or mistyped. Use the menu or go back to the home page.",
      home: "Back to home"
    }
  }
};
