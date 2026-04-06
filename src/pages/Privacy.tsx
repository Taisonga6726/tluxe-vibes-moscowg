import DiamondIcon from '@/components/DiamondIcon';

const Privacy = () => (
  <div className="min-h-screen pt-24 pb-16 px-4">
    <div className="container mx-auto max-w-3xl">
      <h1 className="font-display text-4xl text-3d-gold mb-10 flex items-center gap-3">
        <DiamondIcon className="w-6 h-6" />
        Политика конфиденциальности
      </h1>
      <div className="glossy-black border border-border rounded-lg p-8 md:p-12 space-y-6 text-foreground font-body leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-primary mb-3">1. Общие положения</h2>
          <p>Настоящая политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта TG Luxury Digital.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">2. Сбор данных</h2>
          <p>Мы собираем только данные, которые вы добровольно предоставляете при заполнении форм: имя, телефон, контакт в Telegram. Данные используются исключительно для связи по вашей заявке.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">3. Защита данных</h2>
          <p>Персональные данные хранятся на защищённых серверах и не передаются третьим лицам без вашего согласия. Мы применяем современные методы шифрования и защиты.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary mb-3">4. Права пользователя</h2>
          <p>Вы вправе запросить удаление ваших персональных данных, направив запрос на наш контактный адрес.</p>
        </section>
      </div>
    </div>
  </div>
);

export default Privacy;
