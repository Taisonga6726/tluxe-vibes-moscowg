import { Link } from 'react-router-dom';
import TGLogo from './TGLogo';

const Footer = () => (
  <footer className="border-t border-border glossy-black">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="flex flex-col gap-4">
          <TGLogo size="sm" />
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Премиальные digital-услуги нового поколения. Москва.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-display text-primary text-sm tracking-widest uppercase">Навигация</h4>
          <Link to="/catalog" className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">Каталог услуг</Link>
          <Link to="/cart" className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">Корзина</Link>
          <Link to="/delivery" className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">Доставка</Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-display text-primary text-sm tracking-widest uppercase">Документы</h4>
          <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">Политика конфиденциальности</Link>
          <Link to="/offer" className="text-sm text-muted-foreground hover:text-primary transition-colors font-body">Публичная оферта</Link>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-border text-center">
        <p className="text-xs text-muted-foreground font-body tracking-wider">
          © {new Date().getFullYear()} TG Luxury Digital. ИП Гайдук Т.М. Все права защищены. Москва.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
