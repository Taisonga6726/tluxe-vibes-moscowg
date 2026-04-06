import DiamondIcon from '@/components/DiamondIcon';

const Delivery = () => (
  <div className="min-h-screen pt-24 pb-16 px-4">
    <div className="container mx-auto max-w-3xl">
      <h1 className="font-display text-4xl text-3d-gold mb-10 flex items-center gap-3">
        <DiamondIcon className="w-6 h-6" />
        Условия оказания услуг
      </h1>
      <div className="glossy-black border border-border rounded-lg p-8 md:p-12 space-y-6 text-foreground font-body leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-primary mb-3">Порядок работы</h2>
          <p>После оформления заявки наш менеджер свяжется с вами в течение 1 часа для уточнения деталей проекта. Мы составим техническое задание и согласуем сроки.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">Сроки</h2>
          <p>Средний срок реализации проекта — от 3 до 14 рабочих дней в зависимости от сложности. Экспресс-разработка доступна за дополнительную плату.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">Оплата</h2>
          <p>Оплата производится поэтапно: 50% предоплата, 50% после сдачи проекта. Принимаем безналичный расчёт, карты, криптовалюту.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">Гарантии</h2>
          <p>30 дней бесплатной технической поддержки после сдачи проекта. Гарантия на все разработанные решения — 12 месяцев.</p>
        </section>
      </div>
    </div>
  </div>
);

export default Delivery;
