/* All words on the page, per language. The English page lives at /, the Russian one at /ru. */

export type Plan = {
  name: string; who: string; price: string; per: string; cta: string;
  featured?: boolean; tools: [string, string][]; lines: string[];
};
export type Note = { icon: string; title: string; time: string; body: string; btn?: string };

export type Content = {
  lang: 'en' | 'ru';
  home: string;
  other: { href: string; label: string; name: string };
  skip: string;
  menu: string;
  nav: { services: string; how: string; prices: string; faq: string };
  action: string;
  hero: {
    h1: string; lead: string; secondary: string; aria: string;
    chatTitle: string; online: string; day: string; q: string;
    a: [string, string, string]; srcCalendar: string; srcPrices: string; reply: string; input: string;
    floatLabel: string; floatTime: string; floatTitle: string;
  };
  services: {
    h2: string; lead: string; more: string;
    rows: [string, string, string][];
    diagram: { alt: string; spokes: { label: string; icon: string }[] };
  };
  how: {
    h2: string;
    s1: { h3: string; p: string; aria: string; notes: Note[] };
    s2: { h3: string; p: string; aria: string; icon: string; title: string; q: string; a: [string, string, string]; input: string };
    s3: { h3: string; p: string; aria: string; title: string; count: string; items: string[] };
  };
  work: {
    h2: string; lead: string; visit: string;
    items: { slug: string; name: string; url: string; kind: string; line: string; tags: string[] }[];
  };
  prices: { h2: string; muted: string; badge: string; toolsLabel: string; plans: Plan[] };
  faq: { h2: string; lead: string; aria: string; notes: Note[]; items: [string, string][] };
  book: {
    lead: string; next: string[]; aria: string; notes: Note[];
    fields: { name: string; nameErr: string; contact: 'email' | 'whatsapp'; email: string; emailErr: string; site: string; siteErr: string; type: string; typeErr: string; need: string; needErr: string };
    wa: string; waText: string;
    sent: string; sending: string; failed: string; reply: string;
  };
  close: { h2: string; lead: string };
  footer: {
    lede: string;
    cols: { h3: string; links: [string, string][] }[];
    legal: string;
  };
};

export const en: Content = {
  lang: 'en',
  home: '/',
  other: { href: '/ru', label: 'Русский', name: 'Русская версия' },
  skip: 'Skip to content',
  menu: 'Menu',
  nav: { services: 'Services', how: 'How it works', prices: 'Prices', faq: 'Questions' },
  action: 'Book a growth call',
  hero: {
    h1: 'Marketing for clinics and local trades',
    lead: 'For clinics, law firms and home services: your website, an AI assistant that answers at night and on weekends, your CRM and your ads, run as one system. Launch from $1,900, live in about four weeks.',
    secondary: 'See prices',
    aria: "A clinic's AI assistant books a cleaning for Saturday at 10:30, late on a Friday night",
    chatTitle: 'Front desk', online: 'Online', day: 'Friday, 23:14',
    q: 'Do you have anything on Saturday morning for a cleaning?',
    a: ['Yes, ', 'Saturday at 10:30', ' is free. I can book it under your name now.'],
    srcCalendar: 'Booking calendar', srcPrices: 'Price list', reply: 'Yes please, book it.', input: 'Write a message',
    floatLabel: 'Booked', floatTime: '23:15', floatTitle: 'Cleaning, Saturday 10:30',
  },
  services: {
    h2: 'Services and prices',
    lead: 'Take one service or all of them. Apps from $6,000.',
    more: 'See the packages',
    rows: [
      ['Websites', 'Mobile-first sites with online booking.', 'from $490'],
      ['AI assistants', 'Replies and books on your site, WhatsApp and Instagram.', 'from $800 + $99/mo'],
      ['CRM setup', 'HubSpot or Pipedrive, with reminders built in.', 'from $600'],
      ['Paid ads', 'Google and Meta campaigns, judged by booked visits.', 'from $450/mo'],
      ['Local SEO', 'Your Maps listing, reviews and local pages.', 'from $400/mo'],
      ['Content', 'Posts and short videos built on real client questions.', 'from $400/mo'],
    ],
    diagram: {
      alt: 'sugme connects Google Ads, Meta, Instagram, WhatsApp, Google Maps, HubSpot and Pipedrive into one system.',
      spokes: [
        { label: 'Google Ads', icon: 'google-ads' }, { label: 'Meta', icon: 'meta-icon' },
        { label: 'Instagram', icon: 'instagram-icon' }, { label: 'WhatsApp', icon: 'whatsapp-icon' },
        { label: 'Google Maps', icon: 'google-maps' }, { label: 'HubSpot', icon: 'hubspot' },
        { label: 'Pipedrive', icon: 'pipedrive' },
      ],
    },
  },
  how: {
    h2: 'How an enquiry becomes a booking',
    s1: {
      h3: 'Google and Meta ads',
      p: 'Google, Meta and your Maps listing send people to one place: your site or a chat window.',
      aria: 'New enquiries arrive from Google Ads, Instagram and a missed call',
      notes: [
        { icon: 'google-ads', title: 'New enquiry from Google Ads', time: 'now', body: 'Teeth whitening, asks for a price' },
        { icon: 'instagram-icon', title: 'Instagram message', time: '4m', body: 'Asks if you work on Saturdays' },
        { icon: 'ui:phone', title: 'Missed call at 19:42', time: '12m', body: 'A text went out with the booking link' },
      ],
    },
    s2: {
      h3: 'An AI assistant on WhatsApp',
      p: 'The assistant answers from your prices and FAQ, then puts the visit in your calendar. Hard cases go to a person.',
      aria: "On WhatsApp, the assistant offers a plumber's visit tomorrow between 8 and 10",
      icon: 'whatsapp-icon', title: 'Plumbing, WhatsApp',
      q: 'The boiler stopped. Can someone come tomorrow?',
      a: ['Yes. A technician can come ', 'tomorrow between 8 and 10', '. What is the address?'],
      input: 'Write a message',
    },
    s3: {
      h3: 'Follow-up in the CRM',
      p: 'The CRM sends confirmations, reminders and review requests on time, and every lead has an owner.',
      aria: 'A follow-up list for a new patient, two of five steps done',
      title: 'New patient follow-up', count: '2 of 5',
      items: ['Visit booked, Saturday 10:30', 'Confirmation sent by text', 'Reminder a day before', 'Review request after the visit', 'Recall in six months'],
    },
  },
  work: {
    h2: 'Recent work',
    lead: 'Sites we built and run. All three are live: open one and click around.',
    visit: 'Open site',
    items: [
      { slug: 'besconnect', name: 'BESconnect', url: 'https://besconnect.com', kind: 'Business directory and news',
        line: 'A directory of international companies and entrepreneurs with a business news feed, in Russian and English.',
        tags: ['Next.js', 'RU and EN', 'Catalog'] },
      { slug: 'ozgerim', name: 'Özgerim Holding', url: 'https://ozgerim.com', kind: 'Investment holding',
        line: 'A corporate site for funds, real estate and construction: six business lines, projects, the president and press.',
        tags: ['Next.js', 'Corporate site', 'WhatsApp'] },
      { slug: 'unibp', name: 'University of Budget Projecting', url: 'https://unibp.cc', kind: 'Online investing school',
        line: 'A one-screen landing page for a 12-month stock-investing course, with sign-up straight into WhatsApp.',
        tags: ['Next.js', 'Landing page', 'WhatsApp sign-up'] },
    ],
  },
  prices: {
    h2: 'Prices.', muted: 'The same figures in euros for Europe.', badge: 'Recommended', toolsLabel: 'Tools included',
    plans: [
      {
        name: 'Launch', who: 'For a business starting from scratch.', price: '$1,900', per: 'one-time', cta: 'Start with Launch',
        tools: [['nextjs-icon', 'Next.js'], ['hubspot', 'HubSpot'], ['pipedrive', 'Pipedrive'], ['google-maps', 'Google Maps'], ['google-analytics', 'Google Analytics']],
        lines: ['Website of 5 to 7 pages', 'AI assistant on your site', 'CRM setup in HubSpot or Pipedrive', 'Analytics, call tracking and Maps listing'],
      },
      {
        name: 'Growth', who: 'For a steady flow of new bookings.', price: '$990', per: 'a month', cta: 'Start with Growth', featured: true,
        tools: [['google-ads', 'Google Ads'], ['meta-icon', 'Meta'], ['instagram-icon', 'Instagram'], ['whatsapp-icon', 'WhatsApp']],
        lines: ['Google and Meta ads, spend up to $5,000 a month', 'Local SEO and eight posts or videos a month', 'AI assistant tuning, monthly report and call', 'Three months, then month to month'],
      },
      {
        name: 'Scale', who: 'For several locations or bigger ad budgets.', price: '$1,990', per: 'a month, from', cta: 'Start with Scale',
        tools: [['google-ads', 'Google Ads'], ['meta-icon', 'Meta'], ['tiktok-icon', 'TikTok'], ['youtube-icon', 'YouTube'], ['zapier-icon', 'Zapier']],
        lines: ['Everything in Growth, for several locations', 'Video content and automations', 'A/B tests on pages and ads', 'Ad spend above $5,000 a month, paid to Google and Meta'],
      },
    ],
  },
  faq: {
    h2: 'Questions',
    lead: 'What owners ask before the first call. Anything else, send it with the form below.',
    aria: 'The assistant hands a refund question to a person on the team',
    notes: [
      { icon: 'ui:agent', title: 'Assistant handed you a chat', time: 'now', body: 'A patient asks about a refund', btn: 'Open' },
      { icon: 'ui:check', title: 'Visit booked by the assistant', time: '9m', body: 'Cleaning, Saturday 10:30' },
    ],
    items: [
      ['Will the assistant sound like a robot?', 'No. We write its replies with you, from your prices and your own answers. It hands the chat to a person when it should.'],
      ['Is ad spend included?', 'No. You pay Google and Meta directly, so the ad accounts and their data stay yours.'],
      ['How long is the contract?', 'Launch is a one-time project. Growth and Scale run three months, then month to month.'],
      ['Where is the team?', 'We work remotely from Kazakhstan and hold calls in your working hours, in English.'],
      ['What happens to client data?', 'We sign a data processing agreement and follow GDPR for clients in Europe.'],
    ],
  },
  book: {
    lead: 'Thirty minutes on a video call. We go through your website, your ads and how fast you answer enquiries, and you keep the notes.',
    next: ['A short written audit after the call', 'A fixed quote if you want us to build it', 'No charge for the call'],
    aria: 'A growth call on Google Meet is confirmed for Tuesday at 16:00',
    notes: [
      { icon: 'google-meet', title: 'Growth call confirmed', time: 'now', body: 'Tuesday 16:00 your time, Google Meet' },
      { icon: 'zoom-icon', title: 'Prefer Zoom?', time: '1m', body: 'Reply to the confirmation and we switch' },
    ],
    fields: {
      name: 'Name', nameErr: 'Write your name.', contact: 'whatsapp',
      email: 'WhatsApp contact number', emailErr: 'Write the number with its country code, like +1 555 123 4567.',
      site: 'Business website', siteErr: 'Write your website address.',
      type: 'Type of business', typeErr: 'Write what your business does, like dental clinic.',
      need: 'What should change first', needErr: 'Write one thing you want to fix.',
    },
    wa: 'Contact via WhatsApp', waText: 'Hi! I found sugme.com and want to talk about marketing for my business.',
    sent: 'Your growth call request is in. We reply within one business day.',
    sending: 'Sending…',
    failed: 'Not sent: the connection failed. Your answers are still here, try again.',
    reply: 'We reply within one business day.',
  },
  close: { h2: 'One system for every new client', lead: 'Website, assistant, CRM and ads from one team. Launch from $1,900.' },
  footer: {
    lede: 'Marketing systems for local firms.',
    cols: [
      { h3: 'Services', links: [['#services', 'Websites'], ['#services', 'AI assistants'], ['#services', 'CRM and ads']] },
      { h3: 'How it works', links: [['#how', 'From enquiry to booking'], ['#work', 'Recent work']] },
      { h3: 'Prices', links: [['#prices', 'Launch'], ['#prices', 'Growth'], ['#prices', 'Scale']] },
      { h3: 'Questions', links: [['#faq', 'Answers'], ['#book', 'Contact']] },
    ],
    legal: '© 2026 sugme. Product names and logos are trademarks of their owners.',
  },
};

export const ru: Content = {
  lang: 'ru',
  home: '/ru',
  other: { href: '/', label: 'English', name: 'English version' },
  skip: 'Перейти к содержанию',
  menu: 'Меню',
  nav: { services: 'Услуги', how: 'Как работаем', prices: 'Цены', faq: 'Вопросы' },
  action: 'Записаться на разбор',
  hero: {
    h1: 'Маркетинг для клиник и сферы услуг',
    lead: 'Для клиник, юристов и сервисных компаний: сайт, ИИ-ассистент, который отвечает ночью и в выходные, CRM и реклама в одной системе. Запуск от 105 000 ₸, около четырёх недель.',
    secondary: 'Смотреть цены',
    aria: 'ИИ-ассистент клиники поздно вечером в пятницу записывает пациента на чистку в субботу в 10:30',
    chatTitle: 'Регистратура', online: 'В сети', day: 'Пятница, 23:14',
    q: 'Есть ли время в субботу утром на чистку зубов?',
    a: ['Да, ', 'суббота в 10:30', ' свободна. Могу записать вас прямо сейчас.'],
    srcCalendar: 'Календарь записи', srcPrices: 'Прайс', reply: 'Да, запишите, пожалуйста.', input: 'Напишите сообщение',
    floatLabel: 'Запись', floatTime: '23:15', floatTitle: 'Чистка, суббота 10:30',
  },
  services: {
    h2: 'Услуги и цены',
    lead: 'Возьмите одну услугу или всё сразу. Приложения от 330 000 ₸.',
    more: 'Смотреть пакеты',
    rows: [
      ['Сайты', 'Быстрые сайты под телефон с онлайн-записью.', 'от 27 000 ₸'],
      ['ИИ-ассистенты', 'Отвечают и записывают на сайте, в WhatsApp, Telegram и Instagram. Поддержка 5 500 ₸ в месяц.', 'от 45 000 ₸'],
      ['Настройка CRM', 'amoCRM или Битрикс24 с напоминаниями и воронкой.', 'от 33 000 ₸'],
      ['Реклама', 'Яндекс Директ, Google и таргет, считаем по записям.', 'от 25 000 ₸/мес'],
      ['Локальное SEO', 'Карточки в 2ГИС, Яндекс Картах и Google, отзывы.', 'от 22 000 ₸/мес'],
      ['Контент', 'Посты и короткие видео на вопросы ваших клиентов.', 'от 22 000 ₸/мес'],
    ],
    diagram: {
      alt: 'sugme связывает Яндекс Директ, Google Ads, Instagram, WhatsApp, Telegram и Google Карты в одну систему.',
      spokes: [
        { label: 'Яндекс Директ', icon: 'yandex-ru' }, { label: 'Google Ads', icon: 'google-ads' },
        { label: 'Instagram', icon: 'instagram-icon' }, { label: 'WhatsApp', icon: 'whatsapp-icon' },
        { label: 'Telegram', icon: 'telegram' }, { label: 'Google Карты', icon: 'google-maps' },
      ],
    },
  },
  how: {
    h2: 'Как заявка становится записью',
    s1: {
      h3: 'Реклама и карты',
      p: 'Яндекс, Google, Instagram и карточка в картах ведут людей в одно место: на сайт или в чат.',
      aria: 'Новые заявки приходят из Google Ads, Instagram и с пропущенного звонка',
      notes: [
        { icon: 'google-ads', title: 'Заявка из Google Ads', time: 'сейчас', body: 'Отбеливание, спрашивает цену' },
        { icon: 'instagram-icon', title: 'Сообщение в Instagram', time: '4 мин', body: 'Работаете ли в субботу?' },
        { icon: 'ui:phone', title: 'Пропущенный звонок, 19:42', time: '12 мин', body: 'Ушло сообщение со ссылкой на запись' },
      ],
    },
    s2: {
      h3: 'ИИ-ассистент в WhatsApp',
      p: 'Ассистент отвечает по вашему прайсу и частым вопросам и ставит запись в календарь. Сложные случаи передаёт человеку.',
      aria: 'В WhatsApp ассистент предлагает выезд сантехника завтра с 8 до 10',
      icon: 'whatsapp-icon', title: 'Сантехника, WhatsApp',
      q: 'Котёл перестал работать. Можете приехать завтра?',
      a: ['Да. Мастер может приехать ', 'завтра с 8 до 10', '. Подскажите адрес?'],
      input: 'Напишите сообщение',
    },
    s3: {
      h3: 'Дожим в CRM',
      p: 'CRM сама отправляет подтверждения, напоминания и просьбы об отзыве, а у каждой заявки есть ответственный.',
      aria: 'Список действий по новому пациенту, выполнено два из пяти',
      title: 'Новый пациент', count: '2 из 5',
      items: ['Запись на субботу, 10:30', 'Подтверждение отправлено', 'Напоминание за день', 'Просьба об отзыве после визита', 'Повторный визит через полгода'],
    },
  },
  work: {
    h2: 'Наши работы',
    lead: 'Сайты, которые мы сделали и ведём. Все работают: откройте и посмотрите сами.',
    visit: 'Открыть сайт',
    items: [
      { slug: 'besconnect', name: 'BESconnect', url: 'https://besconnect.com', kind: 'Деловой каталог и новости',
        line: 'Каталог международных компаний и предпринимателей с лентой деловых новостей, на русском и английском.',
        tags: ['Next.js', 'RU и EN', 'Каталог'] },
      { slug: 'ozgerim', name: 'Özgerim Holding', url: 'https://ozgerim.com', kind: 'Инвестиционный холдинг',
        line: 'Корпоративный сайт холдинга: фонды, недвижимость и строительство, шесть направлений, проекты, президент и пресса.',
        tags: ['Next.js', 'Корпоративный сайт', 'WhatsApp'] },
      { slug: 'unibp', name: 'University of Budget Projecting', url: 'https://unibp.cc', kind: 'Онлайн-школа инвестиций',
        line: 'Лендинг годовой программы обучения инвестициям в акции, запись сразу в WhatsApp.',
        tags: ['Next.js', 'Лендинг', 'Запись в WhatsApp'] },
    ],
  },
  prices: {
    h2: 'Цены.', muted: 'Фиксированные, в тенге.', badge: 'Рекомендуем', toolsLabel: 'Что подключаем',
    plans: [
      {
        name: 'Запуск', who: 'Для бизнеса, который начинает с нуля.', price: '105 000 ₸', per: 'разово', cta: 'Начать с Запуска',
        tools: [['nextjs-icon', 'Next.js'], ['yandex-ru', 'Яндекс'], ['google-maps', 'Google Карты'], ['google-analytics', 'Google Analytics']],
        lines: ['Сайт на 5–7 страниц', 'ИИ-ассистент на сайте', 'Настройка amoCRM или Битрикс24', 'Аналитика, коллтрекинг и карточки в картах'],
      },
      {
        name: 'Рост', who: 'Для стабильного потока записей.', price: '55 000 ₸', per: 'в месяц', cta: 'Начать с Роста', featured: true,
        tools: [['yandex-ru', 'Яндекс Директ'], ['google-ads', 'Google Ads'], ['instagram-icon', 'Instagram'], ['whatsapp-icon', 'WhatsApp'], ['telegram', 'Telegram']],
        lines: ['Реклама в Яндексе, Google и соцсетях, бюджет до 2,2 млн ₸ в месяц', 'Локальное SEO и восемь постов или видео в месяц', 'Настройка ассистента, отчёт и созвон раз в месяц', 'Три месяца, дальше помесячно'],
      },
      {
        name: 'Масштаб', who: 'Для сетей и больших рекламных бюджетов.', price: '110 000 ₸', per: 'в месяц, от', cta: 'Начать с Масштаба',
        tools: [['yandex-ru', 'Яндекс'], ['google-ads', 'Google Ads'], ['tiktok-icon', 'TikTok'], ['youtube-icon', 'YouTube'], ['telegram', 'Telegram']],
        lines: ['Всё из Роста для нескольких филиалов', 'Видеоконтент и автоматизации', 'A/B-тесты страниц и объявлений', 'Рекламный бюджет больше 2,2 млн ₸ в месяц'],
      },
    ],
  },
  faq: {
    h2: 'Вопросы',
    lead: 'О чём спрашивают владельцы до первого звонка. Остальное напишите в форме ниже.',
    aria: 'Ассистент передаёт вопрос о возврате денег сотруднику',
    notes: [
      { icon: 'ui:agent', title: 'Ассистент передал вам чат', time: 'сейчас', body: 'Пациент спрашивает о возврате', btn: 'Открыть' },
      { icon: 'ui:check', title: 'Ассистент записал клиента', time: '9 мин', body: 'Чистка, суббота 10:30' },
    ],
    items: [
      ['Ассистент будет звучать как робот?', 'Нет. Мы пишем его ответы вместе с вами, по вашему прайсу и вашим формулировкам. Когда нужно, он передаёт чат человеку.'],
      ['Рекламный бюджет входит в цену?', 'Нет. Вы платите Яндексу и Google напрямую, поэтому рекламные кабинеты и данные остаются вашими.'],
      ['На какой срок договор?', 'Запуск разовый проект. Рост и Масштаб на три месяца, дальше помесячно.'],
      ['Где находится команда?', 'Мы работаем удалённо из Казахстана. Созваниваемся в удобное вам время, на русском.'],
      ['Можно оплатить в тенге или рублях?', 'Да. Цены указаны в тенге. Если удобнее платить в рублях, выставим счёт по курсу на день оплаты.'],
    ],
  },
  book: {
    lead: 'Тридцать минут по видеосвязи. Разбираем ваш сайт, рекламу и скорость ответа на заявки, а записи разбора остаются у вас.',
    next: ['Короткий письменный аудит после звонка', 'Фиксированная смета, если захотите работать с нами', 'Разбор бесплатный'],
    aria: 'Разбор в Google Meet подтверждён на вторник в 16:00',
    notes: [
      { icon: 'google-meet', title: 'Разбор подтверждён', time: 'сейчас', body: 'Вторник 16:00 по вашему времени, Google Meet' },
      { icon: 'telegram', title: 'Удобнее в Telegram?', time: '1 мин', body: 'Ответьте на подтверждение, и мы перенесём' },
    ],
    fields: {
      name: 'Имя', nameErr: 'Напишите ваше имя.', contact: 'whatsapp',
      email: 'Номер WhatsApp', emailErr: 'Напишите номер с кодом страны, например +7 701 123 45 67.',
      site: 'Сайт или Instagram', siteErr: 'Напишите адрес сайта или аккаунта.',
      type: 'Чем занимается бизнес', typeErr: 'Напишите сферу, например стоматология.',
      need: 'Что хотите изменить в первую очередь', needErr: 'Напишите одну задачу.',
    },
    wa: 'Написать в WhatsApp', waText: 'Здравствуйте! Пишу с сайта sugme.com, хочу обсудить маркетинг для бизнеса.',
    sent: 'Заявка на разбор отправлена. Ответим в течение рабочего дня.',
    sending: 'Отправляем…',
    failed: 'Не отправилось: связь прервалась. Ваши ответы на месте, попробуйте ещё раз.',
    reply: 'Ответим в течение рабочего дня.',
  },
  close: { h2: 'Одна система для каждого нового клиента', lead: 'Сайт, ассистент, CRM и реклама от одной команды. Запуск от 105 000 ₸.' },
  footer: {
    lede: 'Маркетинговые системы для сферы услуг.',
    cols: [
      { h3: 'Услуги', links: [['#services', 'Сайты'], ['#services', 'ИИ-ассистенты'], ['#services', 'CRM и реклама']] },
      { h3: 'Как работаем', links: [['#how', 'От заявки до записи'], ['#work', 'Наши работы']] },
      { h3: 'Цены', links: [['#prices', 'Запуск'], ['#prices', 'Рост'], ['#prices', 'Масштаб']] },
      { h3: 'Вопросы', links: [['#faq', 'Ответы'], ['#book', 'Контакты']] },
    ],
    legal: '© 2026 sugme. Названия и логотипы продуктов принадлежат их владельцам.',
  },
};
