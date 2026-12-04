/* content.js — every visible string of the site, in Kazakh, Russian and English.
   Keys and order must be identical in all three languages (checked by tests/check.mjs).
   Facts are supplied by the author only. "TODO:" marks a fact still to be provided;
   the release check fails while any TODO remains. */
window.SITE_CONFIG = {
  // Contact address is split so it never appears as plain text in the page source.
  emailUser: "TODO:email-user",
  emailDomain: "TODO:email-domain",
  github: "https://github.com/TODO:github-username",
  linkedin: ""
};

window.SITE_CONTENT = {
  /* ======================================================================
     ҚАЗАҚША
     ====================================================================== */
  kk: {
    site: { name: "Almas", role: "ҚБТУ студенті" },
    ui: {
      skip: "Негізгі мазмұнға өту",
      navLabel: "Негізгі мәзір",
      langLabel: "Тілді таңдау",
      menu: "Мәзір",
      external: "(жаңа бетте ашылады)"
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
      home: { title: "Almas — ҚБТУ студенті", description: "ҚБТУ студенті Алмастың жеке сайты: білімі, жобалары, қызығушылықтары және жоспарлары." },
      education: { title: "Білім — Almas", description: "Қазақстан-Британ техникалық университеті, мамандық және бұрынғы мектеп." },
      portfolio: { title: "Портфолио — Almas", description: "Аяқталған пәндер, жобалар және дағдылар." },
      activities: { title: "Белсенділік — Almas", description: "Хоббилер, жетістіктер және сабақтан тыс іс-шаралар." },
      plans: { title: "Жоспарлар — Almas", description: "Болашақ оқу және мансап жоспарлары." },
      contact: { title: "Байланыс — Almas", description: "Байланыс формасы, кәсіби сілтемелер және құпиялылық туралы мәлімдеме." },
      notfound: { title: "404 — Бет табылмады", description: "Сұралған бет табылмады." }
    },
    home: {
      eyebrow: "Сәлем, мен —",
      title: "Almas",
      lead: "TODO: бір сөйлем — мамандық, курс және сізді не қызықтырады.",
      ctaPrimary: "Жобаларды көру",
      ctaSecondary: "Хабарласу",
      aboutHeading: "Мен туралы",
      about: "TODO: 3–4 сөйлем өзіңіз туралы.",
      explore: {
        heading: "Сайт бойынша",
        items: [
          { title: "Білім", text: "ҚБТУ, мамандығым және мектебім.", href: "education.html" },
          { title: "Портфолио", text: "Аяқталған пәндер мен жобалар.", href: "portfolio.html" },
          { title: "Белсенділік", text: "Хоббилер, жетістіктер, клубтар.", href: "activities.html" },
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
          { meta: "TODO: жылдар — қазір", title: "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы", text: "TODO: факультет, мамандық, курс." },
          { meta: "TODO: жылдар", title: "TODO: мектеп атауы, қала", text: "TODO: бір сөйлем мектеп туралы (бағаларсыз)." }
        ]
      },
      facts: {
        heading: "Қысқаша",
        items: [
          { label: "Университет", value: "ҚБТУ" },
          { label: "Мамандық", value: "TODO: мамандық" },
          { label: "Курс", value: "TODO: курс" },
          { label: "Оқу тілі", value: "TODO: оқу тілі" }
        ]
      }
    },
    portfolio: {
      eyebrow: "Портфолио",
      title: "Пәндер мен жобалар",
      lead: "ҚБТУ-да аяқтаған пәндерім және дағдыларымды көрсететін жобалар.",
      subjects: {
        heading: "Аяқталған пәндер",
        items: [
          { meta: "TODO: семестр", title: "Бағдарламалық қамтамасыз ету инженериясы", text: "Талаптар, жобалау, UML, тестілеу және іске қосу — осы сайт сол курстың жобасы." },
          { meta: "TODO: семестр", title: "TODO: пән атауы", text: "TODO: пәнде не үйрендіңіз — бір сөйлем." }
        ]
      },
      projects: {
        heading: "Жобалар",
        items: [
          { meta: "HTML · CSS · JavaScript", title: "Осы жеке сайт", text: "Үш тілді, адаптивті сайт; талаптардан бастап InfinityFree-ге шығаруға дейін құжатталған.", href: "TODO:repo-url", linkText: "Бастапқы код" },
          { meta: "TODO: технологиялар", title: "TODO: жоба атауы", text: "TODO: жоба не істейді және сіздің үлесіңіз." }
        ]
      },
      skills: {
        heading: "Дағдылар",
        items: ["HTML", "CSS", "JavaScript", "Git", "TODO: басқа дағдылар"]
      }
    },
    activities: {
      eyebrow: "Белсенділік",
      title: "Оқудан тыс",
      lead: "Бос уақытымда немен айналысамын.",
      hobbies: {
        heading: "Хоббилер",
        items: [
          { title: "TODO: хобби", text: "TODO: қысқаша сипаттама." }
        ]
      },
      achievements: {
        heading: "Жетістіктер",
        items: ["TODO: шынайы жетістік (жыл, атауы)."]
      },
      extracurricular: {
        heading: "Сабақтан тыс іс-шаралар",
        items: [
          { meta: "TODO: жыл", title: "TODO: клуб / волонтерлік", text: "TODO: рөліңіз." }
        ]
      }
    },
    plans: {
      eyebrow: "Жоспарлар",
      title: "Келесі қадамдар",
      lead: "Жақын және алыс болашаққа арналған оқу және мансап мақсаттарым.",
      short: {
        heading: "Жақын болашақ (1–2 жыл)",
        items: [
          { meta: "TODO: мерзім", title: "TODO: мақсат", text: "TODO: қалай жетемін." }
        ]
      },
      long: {
        heading: "Алыс болашақ",
        items: [
          { meta: "TODO: мерзім", title: "TODO: мақсат", text: "TODO: неге бұл маңызды." }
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
      success: "Пошта бағдарламаңыз ашылды — хабарламаны сол жерден жіберіңіз.",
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
    site: { name: "Almas", role: "студент КБТУ" },
    ui: {
      skip: "Перейти к содержимому",
      navLabel: "Главное меню",
      langLabel: "Выбор языка",
      menu: "Меню",
      external: "(откроется в новой вкладке)"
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
      home: { title: "Almas — студент КБТУ", description: "Личный сайт студента КБТУ Алмаса: образование, проекты, интересы и планы." },
      education: { title: "Образование — Almas", description: "Казахстанско-Британский технический университет, специальность и предыдущая школа." },
      portfolio: { title: "Портфолио — Almas", description: "Пройденные дисциплины, проекты и навыки." },
      activities: { title: "Активности — Almas", description: "Хобби, достижения и внеучебная деятельность." },
      plans: { title: "Планы — Almas", description: "Планы на дальнейшую учёбу и карьеру." },
      contact: { title: "Контакты — Almas", description: "Форма обратной связи, профессиональные ссылки и заявление о конфиденциальности." },
      notfound: { title: "404 — Страница не найдена", description: "Запрошенная страница не найдена." }
    },
    home: {
      eyebrow: "Привет, я —",
      title: "Almas",
      lead: "TODO: одно предложение — специальность, курс и что вас интересует.",
      ctaPrimary: "Смотреть проекты",
      ctaSecondary: "Связаться",
      aboutHeading: "Обо мне",
      about: "TODO: 3–4 предложения о себе.",
      explore: {
        heading: "По сайту",
        items: [
          { title: "Образование", text: "КБТУ, моя специальность и школа.", href: "education.html" },
          { title: "Портфолио", text: "Пройденные дисциплины и проекты.", href: "portfolio.html" },
          { title: "Активности", text: "Хобби, достижения, клубы.", href: "activities.html" },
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
          { meta: "TODO: годы — сейчас", title: "Казахстанско-Британский технический университет (КБТУ), Алматы", text: "TODO: факультет, специальность, курс." },
          { meta: "TODO: годы", title: "TODO: название школы, город", text: "TODO: одно предложение о школе (без оценок)." }
        ]
      },
      facts: {
        heading: "Кратко",
        items: [
          { label: "Университет", value: "КБТУ" },
          { label: "Специальность", value: "TODO: специальность" },
          { label: "Курс", value: "TODO: курс" },
          { label: "Язык обучения", value: "TODO: язык обучения" }
        ]
      }
    },
    portfolio: {
      eyebrow: "Портфолио",
      title: "Дисциплины и проекты",
      lead: "Дисциплины, которые я прошёл в КБТУ, и проекты, показывающие мои навыки.",
      subjects: {
        heading: "Пройденные дисциплины",
        items: [
          { meta: "TODO: семестр", title: "Программная инженерия (Software Engineering)", text: "Требования, проектирование, UML, тестирование и запуск — этот сайт является проектом курса." },
          { meta: "TODO: семестр", title: "TODO: название дисциплины", text: "TODO: чему вы научились — одно предложение." }
        ]
      },
      projects: {
        heading: "Проекты",
        items: [
          { meta: "HTML · CSS · JavaScript", title: "Этот личный сайт", text: "Трёхъязычный адаптивный сайт; задокументирован от требований до публикации на InfinityFree.", href: "TODO:repo-url", linkText: "Исходный код" },
          { meta: "TODO: технологии", title: "TODO: название проекта", text: "TODO: что делает проект и ваш вклад." }
        ]
      },
      skills: {
        heading: "Навыки",
        items: ["HTML", "CSS", "JavaScript", "Git", "TODO: другие навыки"]
      }
    },
    activities: {
      eyebrow: "Активности",
      title: "Вне учёбы",
      lead: "Чем я занимаюсь в свободное время.",
      hobbies: {
        heading: "Хобби",
        items: [
          { title: "TODO: хобби", text: "TODO: краткое описание." }
        ]
      },
      achievements: {
        heading: "Достижения",
        items: ["TODO: реальное достижение (год, название)."]
      },
      extracurricular: {
        heading: "Внеучебная деятельность",
        items: [
          { meta: "TODO: год", title: "TODO: клуб / волонтёрство", text: "TODO: ваша роль." }
        ]
      }
    },
    plans: {
      eyebrow: "Планы",
      title: "Следующие шаги",
      lead: "Мои учебные и карьерные цели на ближайшее и далёкое будущее.",
      short: {
        heading: "Ближайшие планы (1–2 года)",
        items: [
          { meta: "TODO: срок", title: "TODO: цель", text: "TODO: как я её достигну." }
        ]
      },
      long: {
        heading: "Долгосрочные планы",
        items: [
          { meta: "TODO: срок", title: "TODO: цель", text: "TODO: почему это важно." }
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
      success: "Открылась ваша почтовая программа — отправьте сообщение оттуда.",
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
    site: { name: "Almas", role: "KBTU student" },
    ui: {
      skip: "Skip to content",
      navLabel: "Main menu",
      langLabel: "Choose language",
      menu: "Menu",
      external: "(opens in a new tab)"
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
      home: { title: "Almas — KBTU student", description: "Personal website of Almas, a KBTU student: education, projects, interests and plans." },
      education: { title: "Education — Almas", description: "Kazakh-British Technical University, major and previous high school." },
      portfolio: { title: "Portfolio — Almas", description: "Completed subjects, projects and skills." },
      activities: { title: "Activities — Almas", description: "Hobbies, achievements and extracurricular activities." },
      plans: { title: "Plans — Almas", description: "Future study and career plans." },
      contact: { title: "Contact — Almas", description: "Contact form, professional links and privacy statement." },
      notfound: { title: "404 — Page not found", description: "The requested page was not found." }
    },
    home: {
      eyebrow: "Hi, I'm",
      title: "Almas",
      lead: "TODO: one sentence — major, year and what interests you.",
      ctaPrimary: "See my projects",
      ctaSecondary: "Get in touch",
      aboutHeading: "About me",
      about: "TODO: 3–4 sentences about yourself.",
      explore: {
        heading: "Explore",
        items: [
          { title: "Education", text: "KBTU, my major and my school.", href: "education.html" },
          { title: "Portfolio", text: "Completed subjects and projects.", href: "portfolio.html" },
          { title: "Activities", text: "Hobbies, achievements, clubs.", href: "activities.html" },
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
          { meta: "TODO: years — present", title: "Kazakh-British Technical University (KBTU), Almaty", text: "TODO: school/faculty, major, year of study." },
          { meta: "TODO: years", title: "TODO: high school name, city", text: "TODO: one sentence about the school (no grades)." }
        ]
      },
      facts: {
        heading: "At a glance",
        items: [
          { label: "University", value: "KBTU" },
          { label: "Major", value: "TODO: major" },
          { label: "Year", value: "TODO: year" },
          { label: "Language of study", value: "TODO: language of study" }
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
          { meta: "TODO: semester", title: "Software Engineering", text: "Requirements, design, UML, testing and launch — this website is the course project." },
          { meta: "TODO: semester", title: "TODO: subject name", text: "TODO: what you learned — one sentence." }
        ]
      },
      projects: {
        heading: "Projects",
        items: [
          { meta: "HTML · CSS · JavaScript", title: "This personal website", text: "A trilingual, responsive site documented from requirements to launch on InfinityFree.", href: "TODO:repo-url", linkText: "Source code" },
          { meta: "TODO: technologies", title: "TODO: project name", text: "TODO: what it does and your contribution." }
        ]
      },
      skills: {
        heading: "Skills",
        items: ["HTML", "CSS", "JavaScript", "Git", "TODO: other skills"]
      }
    },
    activities: {
      eyebrow: "Activities",
      title: "Beyond the classroom",
      lead: "What I do in my free time.",
      hobbies: {
        heading: "Hobbies",
        items: [
          { title: "TODO: hobby", text: "TODO: short description." }
        ]
      },
      achievements: {
        heading: "Achievements",
        items: ["TODO: a real achievement (year, name)."]
      },
      extracurricular: {
        heading: "Extracurricular activities",
        items: [
          { meta: "TODO: year", title: "TODO: club / volunteering", text: "TODO: your role." }
        ]
      }
    },
    plans: {
      eyebrow: "Plans",
      title: "What comes next",
      lead: "My study and career goals for the near and the more distant future.",
      short: {
        heading: "Near term (1–2 years)",
        items: [
          { meta: "TODO: timeframe", title: "TODO: goal", text: "TODO: how I will get there." }
        ]
      },
      long: {
        heading: "Long term",
        items: [
          { meta: "TODO: timeframe", title: "TODO: goal", text: "TODO: why it matters to me." }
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
      success: "Your mail app has opened — send the message from there.",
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
