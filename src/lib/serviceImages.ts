import landingImg from '@/assets/services/landing.jpg';
import corporateImg from '@/assets/services/corporate.jpg';
import ecommerceImg from '@/assets/services/ecommerce.jpg';
import chatbotImg from '@/assets/services/chatbot.jpg';
import analyticsImg from '@/assets/services/analytics.jpg';
import mvpImg from '@/assets/services/mvp.jpg';
import digitalTransformImg from '@/assets/services/digital-transform.jpg';
import productLaunchImg from '@/assets/services/product-launch.jpg';

const serviceImageMap: Record<string, string> = {
  'Лендинг под ключ': landingImg,
  'Корпоративный сайт': corporateImg,
  'Интернет-магазин': ecommerceImg,
  'AI-чатбот для бизнеса': chatbotImg,
  'AI-аналитика данных': analyticsImg,
  'Vibe-coding MVP': mvpImg,
  'Digital-трансформация': digitalTransformImg,
  'Запуск digital-продукта': productLaunchImg,
};

export const getServiceImage = (serviceName: string): string | null => {
  return serviceImageMap[serviceName] || null;
};
