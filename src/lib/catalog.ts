/** Rules of the services catalog: price format, numbering and which blocks are shown. */

export const TURNKEY_OFFER = {
  title: 'Комплексная разработка цифровых решений для бизнеса под ключ',
  price: 50000,
  text: 'От бизнес-идеи и проектирования до создания, тестирования и запуска цифрового продукта.',
};

export const PRICE_NOTE =
  'Стоимость зависит от сложности проекта, количества функций, интеграций и объёма доработок';

const NBSP = '\u00A0';

/** Prices are shown only as «от … ₽». */
export const formatFromPrice = (price: number): string =>
  `от ${String(Math.round(price)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}₽`;

export const formatServiceNumber = (n: number | null | undefined): string =>
  n == null ? '' : String(n).padStart(2, '0');

export interface ServiceBlock {
  heading: string;
  body: string;
}

interface ServiceBlockSource {
  for_whom?: string | null;
  for_what?: string | null;
  task?: string | null;
  creates?: string | null;
  client_gets?: string | null;
}

/** Blocks of a service card in the approved order; a block without text is not shown. */
export const serviceBlocks = (service: ServiceBlockSource): ServiceBlock[] =>
  [
    { heading: 'Для кого', body: service.for_whom },
    { heading: 'Для чего', body: service.for_what },
    { heading: 'Задача', body: service.task },
    { heading: 'Что создаю', body: service.creates },
    { heading: 'Что получает заказчик', body: service.client_gets },
  ]
    .map((b) => ({ heading: b.heading, body: (b.body ?? '').trim() }))
    .filter((b) => b.body !== '');

/** The service after the current one by number; the last one leads back to the first. */
export const nextService = <T extends { id: string; number: number | null }>(
  services: T[],
  currentId: string,
): T | null => {
  const ordered = [...services].sort((a, b) => (a.number ?? 0) - (b.number ?? 0));
  const index = ordered.findIndex((s) => s.id === currentId);
  if (index === -1 || ordered.length < 2) return null;
  return ordered[(index + 1) % ordered.length];
};
