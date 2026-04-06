import landingImg from '@/assets/services/landing.jpg';
import corporateImg from '@/assets/services/corporate.jpg';
import ecommerceImg from '@/assets/services/ecommerce.jpg';
import chatbotImg from '@/assets/services/chatbot.jpg';
import analyticsImg from '@/assets/services/analytics.jpg';
import mvpImg from '@/assets/services/mvp.jpg';
import digitalTransformImg from '@/assets/services/digital-transform.jpg';
import productLaunchImg from '@/assets/services/product-launch.jpg';

interface ServiceCase {
  image: string;
  client: string;
  result: string;
}

const serviceCaseMap: Record<string, ServiceCase> = {
  'Лендинг под ключ': {
    image: landingImg,
    client: 'Салон красоты «Аврора»',
    result: 'Создала продающий лендинг → конверсия в заявки выросла на 340%',
  },
  'Корпоративный сайт': {
    image: corporateImg,
    client: 'Юридическая компания «Правовой Альянс»',
    result: 'Разработала корпоративный сайт на 12 страниц → поток клиентов вырос в 2.5 раза',
  },
  'Интернет-магазин': {
    image: ecommerceImg,
    client: 'Бренд одежды «Модный Дом»',
    result: 'Запустила интернет-магазин с каталогом 500+ товаров → онлайн-продажи с нуля до 1.2 млн ₽/мес',
  },
  'AI-чатбот для бизнеса': {
    image: chatbotImg,
    client: 'Клиника «Смарт Диалог»',
    result: 'Внедрила AI-бота для записи пациентов → нагрузка на администраторов снизилась на 70%',
  },
  'AI-аналитика данных': {
    image: analyticsImg,
    client: 'Инвестиционная компания «Финтех Групп»',
    result: 'Настроила AI-дашборд с предиктивной аналитикой → скорость принятия решений ускорилась в 5 раз',
  },
  'Vibe-coding MVP': {
    image: mvpImg,
    client: 'Стартап «Быстрый Старт»',
    result: 'Собрала MVP за 2 недели вместо 3 месяцев → стартап привлёк первый раунд инвестиций',
  },
  'Digital-трансформация': {
    image: digitalTransformImg,
    client: 'Завод «Промтех Инновации»',
    result: 'Перевела документооборот в цифру → операционные затраты сократились на 40%',
  },
  'Запуск digital-продукта': {
    image: productLaunchImg,
    client: 'Маркетинговое агентство «Вектор Роста»',
    result: 'Запустила digital-продукт полного цикла → 10 000 пользователей за первый месяц',
  },
};

export const getServiceCase = (serviceName: string): ServiceCase | null => {
  return serviceCaseMap[serviceName] || null;
};

export const getServiceImage = (serviceName: string): string | null => {
  return serviceCaseMap[serviceName]?.image || null;
};
