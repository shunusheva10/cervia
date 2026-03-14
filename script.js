// Language content
const translations = {
  ru: {
    "nav.home": "Главная",
    "nav.test": "Тест",
    "nav.science": "Наука",

    "hero.subtitle":
      "Цифровая платформа для профилактики рака шейки матки и повышения осведомлённости о ВПЧ.",
    "hero.cta": "Пройти тест на риск ВПЧ",
    "hero.note":
      "Cervia не заменяет консультацию врача. Платформа помогает повысить осведомлённость, особенно там, где рак шейки матки остаётся одной из ведущих причин заболеваемости.",

    "stats.title": "Почему важно действовать сейчас",
    "stats.subtitle":
      "Во всём мире и в Казахстане рак шейки матки остаётся одной из наиболее распространённых причин онкологических заболеваний у женщин. Осведомлённость и профилактика могут изменить эту статистику.",
    "stats.global": "Мир",
    "stats.kz": "Казахстан",
    "stats.globalCases": "новых случаев рака шейки матки в год",
    "stats.globalDeaths": "смертей в год",
    "stats.hpvShare":
      "случаев рака шейки матки связаны с вирусом папилломы человека (ВПЧ)",
    "stats.kzTitle":
      "Рак шейки матки — второй по распространённости рак среди женщин в Казахстане.",
    "stats.kzText":
      "Это значит, что у тысяч женщин есть шанс предотвратить заболевание, если вовремя пройти вакцинацию против ВПЧ и регулярный скрининг.",

    "why.title": "Почему профилактика ВПЧ имеет значение",
    "why.subtitle":
      "Профилактика рака шейки матки строится на трёх ключевых столпах — вакцинации против ВПЧ, регулярном скрининге и раннем выявлении изменений.",
    "why.vaccination.title": "Вакцинация против ВПЧ",
    "why.vaccination.text":
      "Вакцина против ВПЧ снижает риск развития предраковых изменений и рака шейки матки. Чем раньше сделана вакцинация, тем выше защита.",
    "why.screening.title": "Регулярный скрининг",
    "why.screening.text":
      "ПАП‑тест и тест на ВПЧ помогают обнаружить изменения до того, как они превратятся в рак. Регулярные визиты к гинекологу — ключ к раннему выявлению.",
    "why.early.title": "Раннее выявление",
    "why.early.text":
      "Большинство случаев рака шейки матки можно предотвратить или вылечить на ранних стадиях. Информация и своевременные шаги спасают жизни.",

    "mission.title": "Наша миссия",
    "mission.text":
      "Наша миссия — снизить распространённость рака шейки матки в Казахстане и по всему миру через образование, профилактику и цифровые технологии. Мы помогаем женщинам и клиникам принимать решения, основанные на данных.",
    "mission.tag": "Femtech / Digital health",
    "mission.point1":
      "Повышение осведомлённости о ВПЧ и раке шейки матки.",
    "mission.point2":
      "Поддержка программ вакцинации и скрининга.",
    "mission.point3":
      "Цифровые инструменты для напоминаний и коммуникации с пациентками.",

    "cta.title": "Возьмите контроль над своим здоровьем уже сегодня.",
    "cta.text":
      "Пройдите короткий тест на осведомлённость о риске ВПЧ и узнайте, какие шаги помогут вам защитить себя.",
    "cta.button": "Начать тест на риск ВПЧ",

    // Test page
    "test.title": "Тест осведомлённости о риске ВПЧ",
    "test.subtitle":
      "Ответьте на несколько вопросов о профилактике ВПЧ, чтобы узнать свой уровень осведомлённости и получить рекомендации по дальнейшим шагам.",
    "test.progressLabel": "Вопрос 1 из 6",
    "test.prev": "Назад",
    "test.next": "Далее",

    "test.q1.question": "1. Ваш возраст",
    "test.q1.opt1": "До 25 лет",
    "test.q1.opt2": "25–35 лет",
    "test.q1.opt3": "Старше 35 лет",

    "test.q2.question": "2. Статус вакцинации против ВПЧ",
    "test.q2.opt1": "Полностью привита(‑а) против ВПЧ",
    "test.q2.opt2":
      "Начата вакцинация, но не завершена / не уверена в статусе",
    "test.q2.opt3": "Не привита(‑а) или не знаю",

    "test.q3.question": "3. Когда вы в последний раз были у гинеколога?",
    "test.q3.opt1": "В течение последнего года",
    "test.q3.opt2": "Более года, но менее трёх лет назад",
    "test.q3.opt3": "Очень давно или никогда не была",

    "test.q4.question": "4. История ПАП‑теста (мазок на онкоцитологию)",
    "test.q4.opt1":
      "Прохожу ПАП‑тест регулярно по рекомендации врача",
    "test.q4.opt2": "Делала(‑а) один или два раза, давно",
    "test.q4.opt3":
      "Никогда не делала(‑а) или не знаю, что это такое",

    "test.q5.question":
      "5. Насколько хорошо вы понимаете, что такое ВПЧ?",
    "test.q5.opt1":
      "Хорошо понимаю, читала(‑а) достоверные источники",
    "test.q5.opt2": "Что‑то слышала(‑а), но знаний мало",
    "test.q5.opt3": "Практически ничего не знаю о ВПЧ",

    "test.q6.question":
      "6. Как часто вы проходите общие профилактические осмотры?",
    "test.q6.opt1": "Регулярно (раз в год или чаще)",
    "test.q6.opt2": "Иногда, когда есть повод",
    "test.q6.opt3":
      "Практически не прохожу профилактические осмотры",

    "test.disclaimer":
      "Тест носит информационный характер и не является медицинским заключением. Для оценки индивидуальных рисков обратитесь к врачу.",
    "test.result.yourLevel": "Ваш уровень осведомлённости",
    "test.result.low.title": "Низкий уровень осведомлённости",
    "test.result.low.text":
      "Похоже, вы пока мало знакомы с профилактикой ВПЧ. Рекомендуется узнать больше о вакцинации против ВПЧ и регулярно проходить скрининг. Обсудите вопросы с гинекологом.",
    "test.result.medium.title": "Средний уровень осведомлённости",
    "test.result.medium.text":
      "У вас есть базовые знания о ВПЧ и профилактике, но их стоит расширить. Обсудите с врачом оптимальную частоту ПАП‑теста и возможность вакцинации.",
    "test.result.high.title": "Высокий уровень осведомлённости",
    "test.result.high.text":
      "Вы внимательно относитесь к профилактике и своему здоровью. Продолжайте поддерживать регулярные осмотры и следовать рекомендациям врача по вакцинации и скринингу.",
    "test.result.learnMore":
      "Узнать больше о раке шейки матки",
    "test.result.findClinic": "Найти клинику",
    "test.result.retake": "Пройти тест ещё раз",

    // Science page
    "science.title":
      "Что нужно знать о раке шейки матки и ВПЧ",
    "science.subtitle":
      "Ниже представлена научно обоснованная информация о раке шейки матки, вирусе папилломы человека (ВПЧ) и методах профилактики. Она не заменяет консультацию врача, но помогает подготовиться к разговору со специалистом.",
    "science.what.title": "Что такое рак шейки матки?",
    "science.what.text":
      "Рак шейки матки — это злокачественная опухоль, которая развивается в клетках шейки матки. В большинстве случаев изменения начинаются с предраковых процессов, которые можно обнаружить и вылечить до развития инвазивного рака.",
    "science.hpv.title": "Связь ВПЧ и рака шейки матки",
    "science.hpv.text":
      "Вирус папилломы человека (ВПЧ) — очень распространённая инфекция, передающаяся преимущественно половым путём. Высокие онкогенные типы ВПЧ ответственны примерно за 99% случаев рака шейки матки. У большинства людей вирус устраняется самостоятельно, но у части женщин может приводить к предраковым изменениям.",
    "science.prevention.title": "Методы профилактики",
    "science.prevention.text":
      "Профилактика включает вакцинацию против ВПЧ, регулярные визиты к гинекологу, использование барьерных методов контрацепции и отказ от курения. В совокупности эти меры снижают риск предраковых изменений и развития рака шейки матки.",
    "science.vaccine.title": "Вакцинация против ВПЧ",
    "science.vaccine.text":
      "Вакцины против ВПЧ защищают от наиболее опасных типов вируса, вызывающих рак шейки матки. Международные рекомендации поддерживают вакцинацию подростков и молодых людей до начала или в первые годы половой жизни. Решение о вакцинации взрослых принимается совместно с врачом.",
    "science.pap.title": "ПАП‑тест и скрининг",
    "science.pap.text":
      "ПАП‑тест (мазок на онкоцитологию) и тест на ВПЧ используются для скрининга предраковых изменений. В разных странах существуют свои протоколы по возрасту и частоте обследований, но цель одна — выявить изменения до развития рака.",
    "science.risk.title": "Факторы риска",
    "science.risk.text":
      "К факторам риска относятся персистирующая инфекция ВПЧ, начало половой жизни в раннем возрасте, курение, иммунодефицит, отсутствие регулярного скрининга и некоторые другие факторы. Обсудите свой профиль риска с врачом.",

    "science.stats.title": "Статистика: мир и Казахстан",
    "science.stats.subtitle":
      "Рак шейки матки остаётся одной из самых предотвратимых форм рака при условии широкого охвата вакцинацией и скринингом. В Казахстане он занимает второе место по распространённости среди женских онкологических заболеваний.",
    "science.stats.globalLabel":
      "Мир: новые случаи рака шейки матки",
    "science.stats.globalCases": "Новые случаи",
    "science.stats.globalDeaths": "Смерти",
    "science.stats.kzLabel": "Казахстан: бремя заболевания",
    "science.stats.kzTitle":
      "Рак шейки матки — второй по распространённости рак среди женщин в Казахстане.",
    "science.stats.kzText":
      "Это подчёркивает важность программ вакцинации против ВПЧ и скрининга, ориентированных на женщин и девушек по всей стране.",

    "science.faq.title": "Часто задаваемые вопросы",
    "science.faq.subtitle":
      "Ответы на распространённые вопросы помогут лучше понять, как работает вакцинация против ВПЧ и почему скрининг остаётся важным даже после прививки.",
    "science.faq.q1": "Безопасна ли вакцинация против ВПЧ?",
    "science.faq.a1":
      "Вакцины против ВПЧ прошли крупные клинические исследования и используются во многих странах мира. Наиболее частые реакции — местные (покраснение, болезненность в месте инъекции) и кратковременные. Вопрос о вакцинации всегда следует обсуждать с врачом, учитывая индивидуальные особенности здоровья.",
    "science.faq.q2": "Могут ли взрослые сделать прививку от ВПЧ?",
    "science.faq.a2":
      "Вакцинация наиболее эффективна до начала половой жизни, но в ряде случаев её можно рассматривать и во взрослом возрасте. Решение принимается совместно с врачом на основе возраста, истории половой жизни и других факторов риска.",
    "science.faq.q3":
      "Нужен ли скрининг, если я уже привита против ВПЧ?",
    "science.faq.a3":
      "Да. Вакцина защищает от наиболее частых онкогенных типов ВПЧ, но не покрывает все возможные типы вируса и не лечит уже существующую инфекцию. Поэтому регулярные ПАП‑тесты или комбинированный скрининг остаются важной частью профилактики.",

    // Footer
    // Clinics page
    "clinicsPage.title":
      "Найти клинику для вакцинации и обследования",
    "clinicsPage.subtitle":
      "Используйте интерактивную карту, чтобы найти клиники в Казахстане, где потенциально можно пройти вакцинацию против ВПЧ и обследование шейки матки.",
    "clinicsPage.note":
      "При разрешении доступа к геолокации карта приблизится к вашему региону. Данные о клиниках приведены для демонстрации и не заменяют официальные реестры медицинских организаций.",
    "clinics.popup.cityLabel": "Город",
    "clinics.popup.vaccination":
      "Вакцинация против ВПЧ доступна",
    "clinics.popup.screening":
      "Скрининг шейки матки доступен",
    "clinics.popup.both":
      "Вакцинация против ВПЧ и скрининг доступны",
    "clinics.popup.book": "Записаться",
    "clinics.popup.location": "Ваша локация",

    "footer.tagline":
      "Цифровая платформа для профилактики женского здоровья.",
    "footer.contact": "Контакт для партнёров: hello@cervia.health",
    "footer.rights": "Все права защищены.",
  },
  en: {
    "nav.home": "Home",
    "nav.test": "Test",
    "nav.science": "Science",

    "hero.subtitle":
      "A digital platform for cervical cancer prevention and HPV awareness.",
    "hero.cta": "Check your HPV risk",
    "hero.note":
      "Cervia does not replace a medical consultation. It helps increase awareness, especially in countries where cervical cancer remains one of the leading cancers in women.",

    "stats.title": "Why we need to act now",
    "stats.subtitle":
      "Worldwide and in Kazakhstan, cervical cancer remains one of the most common cancers among women. Awareness and prevention can change this story.",
    "stats.global": "Global",
    "stats.kz": "Kazakhstan",
    "stats.globalCases":
      "new cervical cancer cases every year",
    "stats.globalDeaths": "deaths every year",
    "stats.hpvShare":
      "of cervical cancer cases are caused by human papillomavirus (HPV)",
    "stats.kzTitle":
      "Cervical cancer is the second most common cancer among women in Kazakhstan.",
    "stats.kzText":
      "This means thousands of women could be protected through timely HPV vaccination and regular screening.",

    "why.title": "Why HPV prevention matters",
    "why.subtitle":
      "Cervical cancer prevention stands on three pillars — HPV vaccination, regular screening, and early detection.",
    "why.vaccination.title": "HPV vaccination",
    "why.vaccination.text":
      "HPV vaccines lower the risk of precancerous changes and cervical cancer. The earlier the vaccination, the stronger the protection.",
    "why.screening.title": "Screening",
    "why.screening.text":
      "Pap tests and HPV testing detect changes before they turn into cancer. Regular gynecologist visits are key to early detection.",
    "why.early.title": "Early detection",
    "why.early.text":
      "Most cervical cancer cases can be prevented or treated when found early. Information and timely action save lives.",

    "mission.title": "Our mission",
    "mission.text":
      "Our mission is to reduce cervical cancer in Kazakhstan and globally through prevention, education, and digital health tools. We support women and clinics with data‑driven decisions.",
    "mission.tag": "Femtech / Digital health",
    "mission.point1":
      "Raising awareness about HPV and cervical cancer.",
    "mission.point2":
      "Supporting HPV vaccination and screening programs.",
    "mission.point3":
      "Digital tools for reminders and communication with patients.",

    "cta.title": "Take control of your health today.",
    "cta.text":
      "Take a short HPV awareness test and see which steps can help you protect yourself.",
    "cta.button": "Start the HPV awareness test",

    // Test page
    "test.title": "HPV awareness test",
    "test.subtitle":
      "Answer a few questions about prevention to understand your HPV awareness level and get tailored recommendations.",
    "test.progressLabel": "Question 1 of 6",
    "test.prev": "Back",
    "test.next": "Next",

    "test.q1.question": "1. Your age",
    "test.q1.opt1": "Under 25",
    "test.q1.opt2": "25–35",
    "test.q1.opt3": "Over 35",

    "test.q2.question": "2. HPV vaccination status",
    "test.q2.opt1": "Fully vaccinated against HPV",
    "test.q2.opt2":
      "Started vaccination, but not completed / not sure",
    "test.q2.opt3": "Not vaccinated or not sure",

    "test.q3.question":
      "3. When was your last gynecologist visit?",
    "test.q3.opt1": "Within the last year",
    "test.q3.opt2": "More than a year but less than three years ago",
    "test.q3.opt3": "A very long time ago or never",

    "test.q4.question":
      "4. Pap test (cervical cytology) history",
    "test.q4.opt1":
      "I do Pap tests regularly as recommended",
    "test.q4.opt2":
      "I have done one or two tests, a long time ago",
    "test.q4.opt3":
      "I have never done it or I don’t know what it is",

    "test.q5.question":
      "5. How well do you understand what HPV is?",
    "test.q5.opt1":
      "I understand it well and have read reliable sources",
    "test.q5.opt2":
      "I’ve heard something, but know only a little",
    "test.q5.opt3":
      "I know almost nothing about HPV",

    "test.q6.question":
      "6. How often do you attend general health checkups?",
    "test.q6.opt1": "Regularly (once a year or more often)",
    "test.q6.opt2": "Sometimes, when needed",
    "test.q6.opt3": "Almost never go for checkups",

    "test.disclaimer":
      "This test is for informational purposes only and is not a medical diagnosis. Please talk to your doctor to assess your personal risks.",
    "test.result.yourLevel": "Your awareness level",
    "test.result.low.title": "Low awareness",
    "test.result.low.text":
      "You are just starting to learn about HPV prevention. We recommend learning more about HPV vaccination and regular screening, and discussing these topics with your doctor.",
    "test.result.medium.title": "Medium awareness",
    "test.result.medium.text":
      "You already have some knowledge about HPV and prevention, but there is room to strengthen it. Ask your doctor about the optimal Pap test schedule and HPV vaccination.",
    "test.result.high.title": "High awareness",
    "test.result.high.text":
      "You are proactive about prevention and your health. Keep up with regular check‑ups and follow your doctor’s recommendations about HPV vaccination and screening.",
    "test.result.learnMore": "Learn more about cervical cancer",
    "test.result.findClinic": "Find a clinic",
    "test.result.retake": "Retake the test",

    // Science page
    "science.title":
      "Key facts about cervical cancer and HPV",
    "science.subtitle":
      "Below is evidence‑based information about cervical cancer, human papillomavirus (HPV), and prevention methods. It does not replace a medical consultation but can help you prepare for it.",
    "science.what.title": "What is cervical cancer?",
    "science.what.text":
      "Cervical cancer is a malignant tumor that develops in the cells of the cervix. In many cases, it begins with precancerous changes that can be detected and treated before invasive cancer develops.",
    "science.hpv.title": "The link between HPV and cervical cancer",
    "science.hpv.text":
      "Human papillomavirus (HPV) is a very common infection, usually transmitted through sexual contact. High‑risk HPV types are responsible for about 99% of cervical cancer cases. In most people the virus clears on its own, but in some women it can lead to precancerous changes.",
    "science.prevention.title": "Prevention methods",
    "science.prevention.text":
      "Prevention includes HPV vaccination, regular gynecologist visits, barrier contraception, and not smoking. Together, these measures reduce the risk of precancerous changes and cervical cancer.",
    "science.vaccine.title": "HPV vaccination",
    "science.vaccine.text":
      "HPV vaccines protect against the most dangerous virus types that cause cervical cancer. International guidelines recommend vaccination of adolescents and young adults before or shortly after sexual debut. Vaccination in older adults can be considered individually with a doctor.",
    "science.pap.title": "Pap test and screening",
    "science.pap.text":
      "Pap tests and HPV tests are used to screen for precancerous cervical changes. Different countries have their own age and interval recommendations, but the goal is the same — detect changes before cancer develops.",
    "science.risk.title": "Risk factors",
    "science.risk.text":
      "Risk factors include persistent HPV infection, early sexual debut, smoking, immunosuppression, lack of regular screening, and others. Discuss your individual risk profile with your doctor.",

    "science.stats.title": "Statistics: world and Kazakhstan",
    "science.stats.subtitle":
      "Cervical cancer is one of the most preventable cancers with broad HPV vaccination and screening. In Kazakhstan, it is the second most common cancer among women.",
    "science.stats.globalLabel":
      "World: new cervical cancer cases",
    "science.stats.globalCases": "New cases",
    "science.stats.globalDeaths": "Deaths",
    "science.stats.kzLabel": "Kazakhstan: disease burden",
    "science.stats.kzTitle":
      "Cervical cancer is the second most common cancer among women in Kazakhstan.",
    "science.stats.kzText":
      "This highlights the importance of HPV vaccination and screening programs for women and girls across the country.",

    "science.faq.title": "Frequently asked questions",
    "science.faq.subtitle":
      "These answers can help you better understand how HPV vaccination works and why screening stays important even after vaccination.",
    "science.faq.q1": "Is HPV vaccination safe?",
    "science.faq.a1":
      "HPV vaccines have been extensively studied in large clinical trials and are used in many countries worldwide. The most common reactions are local and short‑lived. Decisions about vaccination should always be discussed with a doctor, considering individual health.",
    "science.faq.q2": "Can adults get the HPV vaccine?",
    "science.faq.a2":
      "Vaccination is most effective before sexual debut, but in some cases it can be considered in adults as well. The decision is made together with a doctor based on age, sexual history, and other risk factors.",
    "science.faq.q3": "Do vaccinated women still need screening?",
    "science.faq.a3":
      "Yes. Vaccines protect against the most common high‑risk HPV types, but not all possible types and do not treat existing infections. Regular Pap or combined screening remains essential.",

    "footer.tagline":
      "Digital platform for women’s health prevention.",
    "footer.contact": "Partner contact: hello@cervia.health",
    "footer.rights": "All rights reserved.",
  },
  kz: {
    "nav.home": "Басты бет",
    "nav.test": "Тест",
    "nav.science": "Ғылым",

    "hero.subtitle":
      "Жатыр мойны обырының алдын алу және HPV туралы ақпарат беретін цифрлық платформа.",
    "hero.cta": "HPV қаупін тексеру",
    "hero.note":
      "Cervia дәрігер кеңесін алмастырмайды. Платформа әйелдер арасында HPV және жатыр мойны обыры туралы хабардарлықты арттыруға көмектеседі.",

    "stats.title": "Неліктен қазір әрекет ету маңызды",
    "stats.subtitle":
      "Әлемде және Қазақстанда жатыр мойны обыры әйелдер арасындағы ең жиі кездесетін обыр түрлерінің бірі болып қала береді. Хабардарлық пен профилактика бұл жағдайды өзгертуі мүмкін.",
    "stats.global": "Әлем",
    "stats.kz": "Қазақстан",
    "stats.globalCases":
      "жатыр мойны обырының жаңа жағдайы жыл сайын",
    "stats.globalDeaths": "өлім жағдайы жыл сайын",
    "stats.hpvShare":
      "жатыр мойны обыры жағдайлары HPV вирусымен байланысты",
    "stats.kzTitle":
      "Жатыр мойны обыры — Қазақстандағы әйелдер арасындағы екінші ең жиі кездесетін обыр.",
    "stats.kzText":
      "Бұл HPV вакцинациясы мен тұрақты скрининг арқылы мыңдаған әйелді қорғауға болатынын көрсетеді.",

    "why.title": "HPV алдын алудың маңызы",
    "why.subtitle":
      "Жатыр мойны обырының алдын алу үш негізгі тірекке сүйенеді — HPV вакцинациясы, тұрақты скрининг және ерте анықтау.",
    "why.vaccination.title": "HPV вакцинациясы",
    "why.vaccination.text":
      "HPV вакцинасы жатыр мойны обырына әкелетін алдыңғы өзгерістердің қаупін азайтады. Вакцина неғұрлым ерте жасалса, қорғаныс соғұрлым жоғары.",
    "why.screening.title": "Скрининг",
    "why.screening.text":
      "ПАП‑тест пен HPV тесті өзгерістерді обырға айналмай тұрып анықтауға көмектеседі. Гинекологқа тұрақты бару ерте анықтаудың кілті.",
    "why.early.title": "Ерте анықтау",
    "why.early.text":
      "Жатыр мойны обыры жағдайларының көбін ерте кезеңде анықталған кезде алдын алуға немесе емдеуге болады. Ақпарат пен уақтылы қадамдар өмірді сақтайды.",

    "mission.title": "Біздің миссиямыз",
    "mission.text":
      "Біздің миссиямыз — Қазақстанда және бүкіл әлемде жатыр мойны обырының таралуын білім беру, профилактика және цифрлық шешімдер арқылы азайту. Біз әйелдер мен клиникаларға деректерге негізделген шешімдер қабылдауға көмектесеміз.",
    "mission.tag": "Femtech / Digital health",
    "mission.point1":
      "HPV және жатыр мойны обыры туралы хабардарлықты арттыру.",
    "mission.point2": "HPV вакцинациясы мен скрининг бағдарламаларын қолдау.",
    "mission.point3":
      "Науқастармен байланыс пен еске салғыштарға арналған цифрлық құралдар.",

    "cta.title": "Денсаулығыңызды бүгіннен бастап қорғаңыз.",
    "cta.text":
      "Қысқа HPV қаупі туралы хабардарлық тестін өтіп, өзіңізді қорғауға көмектесетін қадамдарды біліңіз.",
    "cta.button": "HPV хабардарлық тестін бастау",

    // Test page
    "test.title": "HPV қаупі туралы хабардарлық тесті",
    "test.subtitle":
      "HPV алдын алу туралы бірнеше сұраққа жауап беріп, хабардарлық деңгейіңізді және келесі қадамдарға арналған ұсыныстарды біліңіз.",
    "test.progressLabel": "6 сұрақтың 1‑і",
    "test.prev": "Артқа",
    "test.next": "Келесі",

    "test.q1.question": "1. Сіздің жасыңыз",
    "test.q1.opt1": "25 жасқа дейін",
    "test.q1.opt2": "25–35 жас",
    "test.q1.opt3": "35 жастан жоғары",

    "test.q2.question": "2. HPV вакцинациясы бойынша мәртебеңіз",
    "test.q2.opt1": "HPV вакцинациясының толық курсын алдым",
    "test.q2.opt2":
      "Вакцинацияны бастадым, бірақ аяқталмаған / мәртебеме сенімді емеспін",
    "test.q2.opt3": "Вакцина алмадым немесе сенімді емеспін",

    "test.q3.question":
      "3. Соңғы рет гинекологқа қашан бардыңыз?",
    "test.q3.opt1": "Соңғы бір жыл ішінде",
    "test.q3.opt2":
      "Бір жылдан көп, бірақ үш жылдан аз уақыт бұрын",
    "test.q3.opt3": "Өте баяғыда немесе мүлдем бармадым",

    "test.q4.question":
      "4. ПАП‑тест (онкоцитология) тарихы",
    "test.q4.opt1":
      "Дәрігердің ұсынымы бойынша ПАП‑тестті тұрақты түрде тапсырамын",
    "test.q4.opt2": "Бір‑екі рет ғана тапсырдым, баяғыда",
    "test.q4.opt3":
      "Ешқашан тапсырмадым немесе бұл не екенін білмеймін",

    "test.q5.question":
      "5. HPV деген не екенін қаншалықты жақсы түсінесіз?",
    "test.q5.opt1":
      "Жақсы түсінемін, сенімді дереккөздерді оқыдым",
    "test.q5.opt2":
      "Бірдеңе естідім, бірақ білімім аз",
    "test.q5.opt3": "HPV туралы іс жүзінде ештеңе білмеймін",

    "test.q6.question":
      "6. Профилактикалық тексерулерге қаншалықты жиі барасыз?",
    "test.q6.opt1": "Тұрақты түрде (жылына бір рет немесе жиі)",
    "test.q6.opt2": "Кейде, себеп болғанда ғана",
    "test.q6.opt3":
      "Профилактикалық тексерулерге дерлік бармаймын",

    "test.disclaimer":
      "Бұл тест ақпараттық мақсатта ғана, медициналық қорытынды болып табылмайды. Жеке қауіптерді бағалау үшін дәрігерге жүгініңіз.",
    "test.result.yourLevel":
      "Сіздің хабардарлық деңгейіңіз",
    "test.result.low.title": "Төмен хабардарлық",
    "test.result.low.text":
      "HPV алдын алу туралы ақпаратты енді ғана зерттеп жүрген сияқтысыз. HPV вакцинациясы мен скрининг туралы көбірек біліп, бұл тақырыптарды дәрігермен талқылауды ұсынамыз.",
    "test.result.medium.title": "Орташа хабардарлық",
    "test.result.medium.text":
      "HPV және алдын алу туралы белгілі бір түсінігіңіз бар, бірақ білімді нығайтуға болады. Дәрігерден ПАП‑тест жиілігі мен HPV вакцинациясы туралы сұраңыз.",
    "test.result.high.title": "Жоғары хабардарлық",
    "test.result.high.text":
      "Сіз денсаулығыңызға жауапкершілікпен қарайсыз және алдын алуға көңіл бөлесіз. Дәрігер ұсынған HPV вакцинациясы мен скрининг кестесін сақтауды жалғастырыңыз.",
    "test.result.learnMore":
      "Жатыр мойны обыры туралы көбірек білу",
    "test.result.findClinic": "Клиниканы табу",
    "test.result.retake": "Тесті қайта өту",

    // Science page
    "science.title":
      "Жатыр мойны обыры және HPV туралы негізгі ақпарат",
    "science.subtitle":
      "Төменде жатыр мойны обыры, HPV вирусы және алдын алу әдістері туралы ғылыми негізделген ақпарат берілген. Ол дәрігер кеңесін алмастырмайды, бірақ әңгімеге дайындалуға көмектеседі.",
    "science.what.title": "Жатыр мойны обыры деген не?",
    "science.what.text":
      "Жатыр мойны обыры — жатыр мойнының жасушаларында дамитын қатерлі ісік. Көп жағдайда процесс обыр алды өзгерістерден басталады, оларды ерте анықтап, емдеуге болады.",
    "science.hpv.title":
      "HPV және жатыр мойны обырының байланысы",
    "science.hpv.text":
      "HPV — жыныстық жолмен жиі берілетін өте кең таралған инфекция. Онкогенді жоғары қауіпті HPV типтері жатыр мойны обыры жағдайларының шамамен 99% үшін жауап береді. Көп адамдарда вирус өздігінен жойылады, бірақ кейбір әйелдерде обыр алды өзгерістерге әкелуі мүмкін.",
    "science.prevention.title": "Алдын алу әдістері",
    "science.prevention.text":
      "Алдын алу HPV вакцинациясын, гинекологқа тұрақты баруды, тосқауыл контрацепциясын қолдануды және шылым шекпеуді қамтиды. Бұл шаралар жатыр мойны обырының даму қаупін төмендетеді.",
    "science.vaccine.title": "HPV вакцинациясы",
    "science.vaccine.text":
      "HPV вакциналары жатыр мойны обырына әкелетін қауіпті вирус типтерінен қорғайды. Халықаралық ұсынымдар жасөспірімдер мен жас ересектерге жыныстық белсенділік басталғанға дейін немесе алғашқы жылдары вакцинация жасауды ұсынады. Ересектерге вакцинация мәселесі дәрігермен жеке талқыланады.",
    "science.pap.title": "ПАП‑тест және скрининг",
    "science.pap.text":
      "ПАП‑тест және HPV тесті жатыр мойнының обыр алды өзгерістерін анықтау үшін қолданылады. Әр елде жас бойынша және тексеру жиілігі бойынша өз ұсынымдары бар, бірақ мақсат бір — обыр дамымай тұрып өзгерістерді анықтау.",
    "science.risk.title": "Қауіп факторлары",
    "science.risk.text":
      "Қауіп факторларына ұзақ сақталатын HPV инфекциясы, жыныстық өмірді ерте бастау, шылым шегу, иммунжетіспеушілік, тұрақты скринингтің болмауы және басқа да факторлар жатады. Жеке қауіп профиліңізді дәрігермен талқылаңыз.",

    "science.stats.title": "Статистика: әлем және Қазақстан",
    "science.stats.subtitle":
      "Жатыр мойны обыры HPV вакцинациясы мен скрининг кеңінен енгізілген жағдайда алдын алуға болатын обыр түрлерінің бірі. Қазақстанда ол әйелдер арасындағы екінші ең жиі кездесетін обыр болып саналады.",
    "science.stats.globalLabel":
      "Әлем: жатыр мойны обырының жаңа жағдайлары",
    "science.stats.globalCases": "Жаңа жағдайлар",
    "science.stats.globalDeaths": "Өлім",
    "science.stats.kzLabel": "Қазақстан: ауру ауыртпалығы",
    "science.stats.kzTitle":
      "Жатыр мойны обыры — Қазақстандағы әйелдер арасындағы екінші ең жиі кездесетін обыр.",
    "science.stats.kzText":
      "Бұл HPV вакцинациясы мен скрининг бағдарламаларын бүкіл ел бойынша әйелдер мен қыздарға бағыттаудың маңыздылығын көрсетеді.",

    "science.faq.title": "Жиі қойылатын сұрақтар",
    "science.faq.subtitle":
      "Бұл жауаптар HPV вакцинациясының қалай жұмыс істейтінін және неге вакцинадан кейін де скрининг маңызды екенін жақсырақ түсінуге көмектеседі.",
    "science.faq.q1": "HPV вакцинасы қауіпсіз бе?",
    "science.faq.a1":
      "HPV вакциналары үлкен клиникалық зерттеулерден өтті және әлемнің көптеген елдерінде қолданылады. Ең жиі кездесетін реакциялар — егу орнындағы жергілікті және қысқа мерзімді реакциялар. Вакцинация туралы шешім әрқашан дәрігермен жеке түрде талқылануы керек.",
    "science.faq.q2": "Ересектер HPV вакцинациясын ала ала ма?",
    "science.faq.a2":
      "Вакцинация жыныстық өмір басталғанға дейін ең тиімді, бірақ кейбір жағдайларда ересектер үшін де қарастырылуы мүмкін. Шешім жас, жыныстық өмір тарихы және басқа да қауіп факторларын ескере отырып, дәрігермен бірге қабылданады.",
    "science.faq.q3":
      "HPV вакцинациясынан кейін де скрининг қажет пе?",
    "science.faq.a3":
      "Иә. Вакцина HPV‑дың ең жиі кездесетін онкогенді типтерінен қорғайды, бірақ барлық типтерден емес және бұрыннан бар инфекцияны емдемейді. Сондықтан ПАП‑тест немесе біріктірілген скрининг профилактиканың маңызды бөлігі болып қала береді.",

    // Clinics page
    "clinicsPage.title":
      "Вакцинация және тексеру үшін клиниканы табу",
    "clinicsPage.subtitle":
      "Қазақстан аумағындағы HPV вакцинациясы мен жатыр мойны обырының скринингі ұсынылуы мүмкін клиникаларды көрсету үшін интерактивті картаны пайдаланыңыз.",
    "clinicsPage.note":
      "Геолокацияға рұқсат берсеңіз, карта сізге жақын аймаққа масштабталады. Клиникалар туралы деректер демонстрациялық мақсатта көрсетілген және ресми медициналық ұйымдар тізімін алмастырмайды.",
    "clinics.popup.cityLabel": "Қала",
    "clinics.popup.vaccination":
      "HPV вакцинациясы қолжетімді",
    "clinics.popup.screening":
      "Жатыр мойны обырына скрининг қолжетімді",
    "clinics.popup.both":
      "HPV вакцинациясы және скрининг қолжетімді",
    "clinics.popup.book": "Жазылу",
    "clinics.popup.location": "Сіздің орналасуыңыз",

    "footer.tagline":
      "Әйел денсаулығының алдын алуға арналған цифрлық платформа.",
    "footer.contact":
      "Серіктестер үшін байланыс: hello@cervia.health",
    "footer.rights": "Барлық құқықтар қорғалған.",
  },
};

let currentLang = "ru";

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  applyTranslations(lang);
}

function setupLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      setLanguage(lang);
    });
  });
}

// Animated counters on index
function setupCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        obs.unobserve(el);

        const target = Number(el.getAttribute("data-counter-to") || "0");
        const duration = 1200;
        const startTime = performance.now();

        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const value = Math.floor(target * progress);
          el.textContent = value.toLocaleString("ru-RU");
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

// Chart bar animation on science page
function setupBars() {
  const bars = document.querySelectorAll("[data-bar]");
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        obs.unobserve(el);
        const width = Number(el.getAttribute("data-bar-width") || "0");
        el.style.width = width + "%";
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach((b) => observer.observe(b));
}

// FAQ accordion
function setupFAQ() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      items.forEach((i) => i.classList.remove("open"));
      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}

// Clinics map (Leaflet)
function setupClinicsMap() {
  const mapContainer = document.getElementById("map");
  if (!mapContainer || typeof L === "undefined") return;

  // Center roughly over Kazakhstan
  const map = L.map("map", {
    zoomControl: true,
  }).setView([47.5, 67.5], 4.7);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(map);

  const clinicData = [
    {
      name: "Astana Medical Center",
      city: "Astana",
      coords: [51.128, 71.43],
      serviceKey: "clinics.popup.both",
    },
    {
      name: "Almaty Women's Health Clinic",
      city: "Almaty",
      coords: [43.238, 76.945],
      serviceKey: "clinics.popup.vaccination",
    },
    {
      name: "Kostanay Screening Center",
      city: "Kostanay",
      coords: [53.219, 63.62],
      serviceKey: "clinics.popup.screening",
    },
  ];

  function buildPopup({ name, city, serviceKey }) {
    const dict = translations[currentLang];
    const cityLabel = dict["clinics.popup.cityLabel"] || "City";
    const serviceText = dict[serviceKey] || "";
    const bookLabel = dict["clinics.popup.book"] || "Book appointment";

    return `
      <div class="clinic-popup">
        <strong>${name}</strong><br/>
        <span>${cityLabel}: ${city}</span><br/>
        <span>${serviceText}</span><br/>
        <button type="button" class="btn btn-primary clinic-popup-btn" style="margin-top:8px;font-size:0.8rem;padding:6px 12px;">
          ${bookLabel}
        </button>
      </div>
    `;
  }

  clinicData.forEach((clinic) => {
    const marker = L.marker(clinic.coords).addTo(map);
    marker.on("click", () => {
      marker.bindPopup(buildPopup(clinic), { maxWidth: 260 }).openPopup();
    });
  });

  // User location
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        map.setView([latitude, longitude], 10);
        const dict = translations[currentLang];
        const label =
          dict["clinics.popup.location"] || "Your location";
        const userMarker = L.marker([latitude, longitude]).addTo(map);
        userMarker.bindPopup(label);
      },
      () => {
        // silently fail if user denies
      }
    );
  }
}

// Multi‑step HPV awareness test
function setupHpVTest() {
  const form = document.getElementById("hpv-test-form");
  if (!form) return;

  const steps = Array.from(form.querySelectorAll(".test-step"));
  const totalSteps = steps.length;
  let currentStep = 1;

  const progressLabel = document.getElementById("test-progress-label");
  const progressBarFill = document.getElementById("test-progress-bar-fill");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const resultWrapper = document.getElementById("test-result");
  const resultCard = document.getElementById("result-card");
  const resultLevelEl = document.getElementById("result-level");
  const resultMessageEl = document.getElementById("result-message");
  const btnRetake = document.getElementById("btn-retake");

  function updateProgress() {
    if (progressBarFill) {
      const width = (currentStep / totalSteps) * 100;
      progressBarFill.style.width = width + "%";
    }

    if (progressLabel) {
      // Simple language‑specific label
      if (currentLang === "en") {
        progressLabel.textContent = `Question ${currentStep} of ${totalSteps}`;
      } else if (currentLang === "kz") {
        progressLabel.textContent = `${totalSteps} сұрақтың ${currentStep}-і`;
      } else {
        progressLabel.textContent = `Вопрос ${currentStep} из ${totalSteps}`;
      }
    }

    if (btnPrev) {
      btnPrev.disabled = currentStep === 1;
    }
    if (btnNext) {
      if (currentStep === totalSteps) {
        btnNext.setAttribute("data-finish", "true");
      } else {
        btnNext.removeAttribute("data-finish");
      }
    }
  }

  function showStep(step) {
    steps.forEach((s) => {
      s.classList.toggle(
        "active",
        Number(s.getAttribute("data-step")) === step
      );
    });
    currentStep = step;
    updateProgress();
  }

  function validateCurrentStep() {
    const stepEl = steps.find(
      (s) => Number(s.getAttribute("data-step")) === currentStep
    );
    if (!stepEl) return true;
    const name = stepEl.querySelector("input[type='radio']")?.name;
    if (!name) return true;
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    return !!checked;
  }

  function alertCompleteCurrent() {
    if (currentLang === "en") {
      alert("Please answer this question to continue.");
    } else if (currentLang === "kz") {
      alert("Келесіге өту үшін осы сұраққа жауап беріңіз.");
    } else {
      alert("Пожалуйста, ответьте на этот вопрос, чтобы продолжить.");
    }
  }

  function calculateScore() {
    let total = 0;
    const names = ["q1", "q2", "q3", "q4", "q5", "q6"];
    names.forEach((name) => {
      const selected = form.querySelector(`input[name="${name}"]:checked`);
      if (selected) {
        total += Number(selected.dataset.score || 0);
      }
    });
    return total;
  }

  function showResult() {
    const score = calculateScore();
    let levelKey;
    if (score <= 4) {
      levelKey = "low";
    } else if (score <= 8) {
      levelKey = "medium";
    } else {
      levelKey = "high";
    }

    const dict = translations[currentLang];
    const titleKey = `test.result.${levelKey}.title`;
    const textKey = `test.result.${levelKey}.text`;

    if (resultLevelEl) {
      resultLevelEl.textContent = dict[titleKey] || "";
    }
    if (resultMessageEl) {
      resultMessageEl.textContent = dict[textKey] || "";
    }

    if (resultCard) {
      resultCard.classList.remove(
        "result-card--low",
        "result-card--medium",
        "result-card--high"
      );
      resultCard.classList.add(`result-card--${levelKey}`);
    }

    if (resultWrapper) {
      resultWrapper.hidden = false;
      resultWrapper.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentStep > 1) {
        showStep(currentStep - 1);
      }
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (!validateCurrentStep()) {
        alertCompleteCurrent();
        return;
      }
      const isFinish = btnNext.getAttribute("data-finish") === "true";
      if (isFinish) {
        showResult();
      } else if (currentStep < totalSteps) {
        showStep(currentStep + 1);
      }
    });
  }

  if (btnRetake && resultWrapper) {
    btnRetake.addEventListener("click", () => {
      form.reset();
      resultWrapper.hidden = true;
      showStep(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  showStep(1);
}

function setCurrentYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupLanguageSwitcher();
  setCurrentYear();

  const page = document.body.getAttribute("data-page");

  if (page === "index") {
    setupCounters();
  }

  if (page === "test") {
    setupHpVTest();
  }

  if (page === "science") {
    setupBars();
    setupFAQ();
  }

  if (page === "clinics") {
    setupClinicsMap();
  }

  // Buttons that should open clinics page
  document
    .querySelectorAll("[data-open-clinics]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "clinics.html";
      });
    });

  // Apply initial language (Russian by default)
  setLanguage(currentLang);
});


