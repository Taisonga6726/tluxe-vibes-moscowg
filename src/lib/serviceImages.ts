import landingImg from '@/assets/services/landing.jpg';
import corporateImg from '@/assets/services/corporate.jpg';
import ecommerceImg from '@/assets/services/ecommerce.jpg';
import chatbotImg from '@/assets/services/chatbot.jpg';
import analyticsImg from '@/assets/services/analytics.jpg';
import mvpImg from '@/assets/services/mvp.jpg';
import digitalTransformImg from '@/assets/services/digital-transform.jpg';
import productLaunchImg from '@/assets/services/product-launch.jpg';
import webappImg from '@/assets/services/webapp.jpg';
import automationImg from '@/assets/services/automation.jpg';
import gameImg from '@/assets/services/game.jpg';
import interactiveImg from '@/assets/services/interactive.jpg';
import experimentImg from '@/assets/services/experiment.jpg';

// Case screenshots
import landing1 from '@/assets/cases/landing-1.jpg';
import landing2 from '@/assets/cases/landing-2.jpg';
import landing3 from '@/assets/cases/landing-3.jpg';
import corporate1 from '@/assets/cases/corporate-1.jpg';
import corporate2 from '@/assets/cases/corporate-2.jpg';
import corporate3 from '@/assets/cases/corporate-3.jpg';
import ecommerce1 from '@/assets/cases/ecommerce-1.jpg';
import ecommerce2 from '@/assets/cases/ecommerce-2.jpg';
import ecommerce3 from '@/assets/cases/ecommerce-3.jpg';
import chatbot1 from '@/assets/cases/chatbot-1.jpg';
import chatbot2 from '@/assets/cases/chatbot-2.jpg';
import chatbot3 from '@/assets/cases/chatbot-3.jpg';
import analytics1 from '@/assets/cases/analytics-1.jpg';
import analytics2 from '@/assets/cases/analytics-2.jpg';
import analytics3 from '@/assets/cases/analytics-3.jpg';
import mvp1 from '@/assets/cases/mvp-1.jpg';
import mvp2 from '@/assets/cases/mvp-2.jpg';
import mvp3 from '@/assets/cases/mvp-3.jpg';
import digital1 from '@/assets/cases/digital-1.jpg';
import digital2 from '@/assets/cases/digital-2.jpg';
import digital3 from '@/assets/cases/digital-3.jpg';
import launch1 from '@/assets/cases/launch-1.jpg';
import launch2 from '@/assets/cases/launch-2.jpg';
import launch3 from '@/assets/cases/launch-3.jpg';
import webapp1 from '@/assets/cases/webapp-1.jpg';
import webapp2 from '@/assets/cases/webapp-2.jpg';
import webapp3 from '@/assets/cases/webapp-3.jpg';
import automation1 from '@/assets/cases/automation-1.jpg';
import automation2 from '@/assets/cases/automation-2.jpg';
import automation3 from '@/assets/cases/automation-3.jpg';
import game1 from '@/assets/cases/game-1.jpg';
import game2 from '@/assets/cases/game-2.jpg';
import game3 from '@/assets/cases/game-3.jpg';
import interactive1 from '@/assets/cases/interactive-1.jpg';
import interactive2 from '@/assets/cases/interactive-2.jpg';
import interactive3 from '@/assets/cases/interactive-3.jpg';
import experiment1 from '@/assets/cases/experiment-1.jpg';
import experiment2 from '@/assets/cases/experiment-2.jpg';
import experiment3 from '@/assets/cases/experiment-3.jpg';

export interface ServiceCase {
  image: string;
  client: string;
  result: string;
  task: string;
  details: string[];
  screenshots: { src: string; caption: string }[];
}

const serviceCaseMap: Record<string, ServiceCase> = {
  'Лендинг под ключ': {
    image: landingImg,
    client: 'Салон красоты «Аврора»',
    task: 'Создать продающий лендинг для привлечения клиентов на процедуры премиум-класса',
    result: 'Конверсия в заявки выросла на 340% за первый месяц',
    details: [
      'Разработала уникальный дизайн в бирюзово-белой палитре бренда',
      'Интегрировала онлайн-запись и CRM-систему',
      'Настроила SEO — сайт вышел в ТОП-5 по ключевым запросам',
      'Адаптивная вёрстка под все устройства',
      'Скорость загрузки < 1.5 сек (PageSpeed 95+)',
    ],
    screenshots: [
      { src: landing1, caption: 'Главная страница — hero-секция' },
      { src: landing2, caption: 'Страница услуг с карточками' },
      { src: landing3, caption: 'Мобильная версия' },
    ],
  },
  'Корпоративный сайт': {
    image: corporateImg,
    client: 'Юридическая компания «Правовой Альянс»',
    task: 'Разработать представительский сайт для крупной юридической фирмы с каталогом услуг',
    result: 'Поток клиентов вырос в 2.5 раза, доверие к бренду укрепилось',
    details: [
      'Корпоративный сайт на 12 страниц в тёмно-синей палитре с золотом',
      'CMS-панель для самостоятельного обновления контента',
      'Раздел «Команда» с профилями юристов',
      'Блог с юридическими статьями для SEO-продвижения',
      'Интеграция с Telegram для мгновенных уведомлений о заявках',
    ],
    screenshots: [
      { src: corporate1, caption: 'Главная страница с командой' },
      { src: corporate2, caption: 'Раздел «Наша команда»' },
      { src: corporate3, caption: 'Блог с юридическими статьями' },
    ],
  },
  'Интернет-магазин': {
    image: ecommerceImg,
    client: 'Бренд одежды «Модный Дом»',
    task: 'Запустить полноценный интернет-магазин с каталогом 500+ товаров и мобильной версией',
    result: 'Онлайн-продажи с нуля до 1.2 млн ₽/мес за 3 месяца',
    details: [
      'Каталог с фильтрацией по размеру, цвету, категории',
      'Корзина, избранное, личный кабинет',
      'Интеграция платёжных систем и доставки',
      'Мобильная версия с удобной навигацией',
      'Автоматическая синхронизация остатков с 1С',
    ],
    screenshots: [
      { src: ecommerce1, caption: 'Каталог товаров' },
      { src: ecommerce2, caption: 'Карточка товара' },
      { src: ecommerce3, caption: 'Мобильная версия магазина' },
    ],
  },
  'AI-чатбот для бизнеса': {
    image: chatbotImg,
    client: 'Клиника «Смарт Диалог»',
    task: 'Внедрить AI-бота для автоматической записи пациентов и ответов на частые вопросы',
    result: 'Нагрузка на администраторов снизилась на 70%, пациенты записываются 24/7',
    details: [
      'GPT-чатбот обучен на базе знаний клиники',
      'Автоматическая запись на приём с выбором врача и времени',
      'Ответы на 200+ частых вопросов о процедурах и ценах',
      'Интеграция с Telegram и виджет на сайт',
      'Аналитика обращений для улучшения сервиса',
    ],
    screenshots: [
      { src: chatbot1, caption: 'Интерфейс чатбота на сайте' },
      { src: chatbot2, caption: 'Панель аналитики обращений' },
      { src: chatbot3, caption: 'Мобильный чат с ботом' },
    ],
  },
  'AI-аналитика данных': {
    image: analyticsImg,
    client: 'Инвестиционная компания «Финтех Групп»',
    task: 'Настроить AI-дашборд с предиктивной аналитикой для принятия инвестиционных решений',
    result: 'Скорость принятия решений ускорилась в 5 раз, точность прогнозов — 87%',
    details: [
      'Дашборд с визуализацией ключевых метрик в реальном времени',
      'Предиктивные модели на основе машинного обучения',
      'Автоматические отчёты по портфелю',
      'Система алертов при аномальных отклонениях',
      'Интеграция с внешними источниками данных через API',
    ],
    screenshots: [
      { src: analytics1, caption: 'Главный дашборд аналитики' },
      { src: analytics2, caption: 'Отчёт по портфелю' },
      { src: analytics3, caption: 'Система AI-алертов' },
    ],
  },
  'Vibe-coding MVP': {
    image: mvpImg,
    client: 'Стартап «Быстрый Старт»',
    task: 'Собрать рабочий MVP продукта за 2 недели для привлечения инвестиций',
    result: 'MVP готов за 14 дней вместо 3 месяцев, стартап привлёк первый раунд',
    details: [
      'Полноценное веб-приложение с дашбордом и аналитикой',
      'Мобильная версия с адаптивным дизайном',
      'Авторизация и личные кабинеты пользователей',
      'AI-ассистент для автоматизации ключевых процессов',
      'Инфраструктура готова к масштабированию',
    ],
    screenshots: [
      { src: mvp1, caption: 'Дашборд приложения' },
      { src: mvp2, caption: 'Профиль и подписки' },
      { src: mvp3, caption: 'Мобильная версия MVP' },
    ],
  },
  'Digital-трансформация': {
    image: digitalTransformImg,
    client: 'Завод «Промтех Инновации»',
    task: 'Перевести бумажный документооборот и бизнес-процессы завода в цифровой формат',
    result: 'Операционные затраты сократились на 40%, скорость обработки заказов — в 3 раза',
    details: [
      'Аудит текущих бизнес-процессов и выявление узких мест',
      'Цифровой документооборот с электронной подписью',
      'CRM для управления клиентами и заказами',
      'Автоматизация отчётности и контроля качества',
      'Обучение сотрудников и техническая поддержка',
    ],
    screenshots: [
      { src: digital1, caption: 'Система документооборота' },
      { src: digital2, caption: 'CRM — управление заказами' },
      { src: digital3, caption: 'Дашборд контроля качества' },
    ],
  },
  'Запуск digital-продукта': {
    image: productLaunchImg,
    client: 'Маркетинговое агентство «Вектор Роста»',
    task: 'Запустить digital-продукт полного цикла: от исследования до маркетинга',
    result: '10 000 пользователей за первый месяц, ROI маркетинга — 420%',
    details: [
      'Исследование рынка и конкурентный анализ',
      'Дизайн и разработка платформы',
      'Маркетинговая стратегия и запуск рекламных кампаний',
      'Аналитика и оптимизация конверсий',
      'Пост-запуск: A/B тесты и итеративные улучшения',
    ],
    screenshots: [
      { src: launch1, caption: 'Лендинг запуска продукта' },
      { src: launch2, caption: 'Маркетинговая аналитика' },
      { src: launch3, caption: 'A/B тестирование' },
    ],
  },
  'Веб-приложение': {
    image: webappImg,
    client: 'Платформа «Облако Задач»',
    task: 'Создать SaaS-приложение для управления проектами с real-time совместной работой',
    result: '5 000 активных пользователей за 2 месяца, retention 78%',
    details: [
      'SPA-приложение с дашбордами и канбан-досками',
      'Real-time совместная работа нескольких пользователей',
      'PWA — работает как нативное приложение на телефоне',
      'Авторизация через email и Google',
      'API-интеграция с Telegram и календарём',
    ],
    screenshots: [
      { src: webapp1, caption: 'Канбан-доска проекта' },
      { src: webapp2, caption: 'Календарь команды' },
      { src: webapp3, caption: 'Мобильное приложение' },
    ],
  },
  'Автоматизация бизнес-процессов': {
    image: automationImg,
    client: 'Транспортная компания «Логистика Про»',
    task: 'Автоматизировать обработку заявок, генерацию документов и уведомления клиентов',
    result: 'Время обработки заявки сократилось с 40 минут до 2 минут',
    details: [
      'AI-классификация входящих заявок по типу и приоритету',
      'Автоматическая генерация договоров и актов по шаблонам',
      'Email и Telegram-уведомления клиентам о статусе',
      'Интеграция с 1С и CRM-системой',
      'Дашборд для контроля всех процессов в реальном времени',
    ],
    screenshots: [
      { src: automation1, caption: 'Дашборд обработки заявок' },
      { src: automation2, caption: 'Генерация документов' },
      { src: automation3, caption: 'Мобильный трекинг доставки' },
    ],
  },
  'Браузерная игра / геймификация': {
    image: gameImg,
    client: 'Детский центр «Играй Город»',
    task: 'Создать браузерный квиз с геймификацией для привлечения семей на мероприятия',
    result: 'Охват 50 000 человек, конверсия в визиты — 12%',
    details: [
      'Интерактивный квиз с персонажами и наградами',
      'Таблица лидеров и система бейджей',
      'Интеграция с соцсетями для вирусного распространения',
      'Адаптивный дизайн для мобильных устройств',
      'Аналитика вовлечённости и воронки конверсий',
    ],
    screenshots: [
      { src: game1, caption: 'Интерфейс квиза' },
      { src: game2, caption: 'Таблица лидеров' },
      { src: game3, caption: 'Мобильная версия игры' },
    ],
  },
  'Интерактивный проект': {
    image: interactiveImg,
    client: 'Ювелирный дом «Кристалл»',
    task: 'Создать иммерсивный 3D-шоурум для демонстрации коллекции украшений онлайн',
    result: 'Среднее время на сайте выросло с 40 сек до 4.5 минут, продажи +85%',
    details: [
      '3D-визуализация каждого украшения с вращением на 360°',
      'Интерактивный конфигуратор — выбор металла и камней',
      'Анимированные переходы между коллекциями',
      'AR-примерка через камеру смартфона',
      'Premium UX с эффектами частиц и подсветки',
    ],
    screenshots: [
      { src: interactive1, caption: '3D-шоурум с конфигуратором' },
      { src: interactive2, caption: 'Галерея коллекций' },
      { src: interactive3, caption: 'AR-примерка на смартфоне' },
    ],
  },
  'Экспериментальный проект': {
    image: experimentImg,
    client: 'Галерея современного искусства «Нейро Арт»',
    task: 'Создать генеративную AI-инсталляцию для выставки цифрового искусства',
    result: 'Выставку посетили 8 000 человек, 15 публикаций в СМИ',
    details: [
      'Генеративные визуализации на основе нейросетей',
      'Интерактивное взаимодействие зрителей с инсталляцией',
      'Data-art: визуализация данных из соцсетей в реальном времени',
      'Проекционный маппинг на стены галереи',
      'Веб-версия для удалённого просмотра',
    ],
    screenshots: [
      { src: experiment1, caption: 'Генеративная визуализация' },
      { src: experiment2, caption: 'Проекционный маппинг' },
      { src: experiment3, caption: 'Мобильная веб-версия' },
    ],
  },
};

export const getServiceCase = (serviceName: string): ServiceCase | null => {
  return serviceCaseMap[serviceName] || null;
};

export const getServiceImage = (serviceName: string): string | null => {
  return serviceCaseMap[serviceName]?.image || null;
};
