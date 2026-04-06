import DiamondIcon from '@/components/DiamondIcon';

const Offer = () => (
  <div className="min-h-screen pt-24 pb-16 px-4">
    <div className="container mx-auto max-w-3xl">
      <h1 className="font-display text-4xl text-3d-gold mb-10 flex items-center gap-3">
        <DiamondIcon className="w-6 h-6" />
        Публичная оферта
      </h1>
      <div className="glossy-black border border-border rounded-lg p-8 md:p-12 space-y-6 text-foreground font-body leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-primary mb-3">1. Предмет оферты</h2>
          <p>Исполнитель (TG Luxury Digital) предлагает Заказчику услуги в области digital-разработки, AI-решений и полного цикла digital-маркетинга на условиях, изложенных в настоящей оферте.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">2. Акцепт оферты</h2>
          <p>Оформление заявки через сайт является акцептом настоящей оферты и означает согласие с её условиями.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">3. Стоимость и оплата</h2>
          <p>Стоимость услуг определяется согласно каталогу на сайте. Окончательная стоимость фиксируется в договоре после согласования технического задания.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">4. Ответственность сторон</h2>
          <p>Исполнитель гарантирует качество оказанных услуг и несёт ответственность в рамках действующего законодательства РФ.</p>
        </section>
      </div>
    </div>
  </div>
);

export default Offer;
