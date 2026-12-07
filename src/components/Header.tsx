import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import TGLogo from './TGLogo';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Главная' },
    { to: '/catalog', label: 'Каталог' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <TGLogo size="sm" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="brand-header-title font-display text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-gold-gradient-3d">
              Искусство технологий
            </span>
            <span className="hidden sm:block font-body text-[0.7rem] font-light tracking-wider text-muted-foreground">
              Специалист по нейросетям Таня Гайдук
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className="font-body text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Button variant="outline" size="icon" className="md:hidden" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass-dark border-t border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {links.map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
