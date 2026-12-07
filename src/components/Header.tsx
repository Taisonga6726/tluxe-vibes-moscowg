import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import TGLogo from './TGLogo';
import { motion, AnimatePresence } from 'framer-motion';
import { siteMenu } from '@/lib/home';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = siteMenu(useLocation().pathname === '/');
  const linkClass = 'font-body text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <TGLogo size="sm" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="brand-header-title font-display text-sm font-semibold italic tracking-wide text-gold-gradient-3d">
              Искусство технологий
            </span>
            <span className="hidden sm:block font-body text-[0.7rem] font-light tracking-wider text-muted-foreground">
              Специалист по нейросетям Таня Гайдук
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {items.map(item => 'to' in item
            ? <Link key={item.label} to={item.to} className={linkClass}>{item.label}</Link>
            : <a key={item.label} href={item.href} className={linkClass}>{item.label}</a>)}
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
              {items.map(item => 'to' in item
                ? <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)} className={linkClass}>{item.label}</Link>
                : <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className={linkClass}>{item.label}</a>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
