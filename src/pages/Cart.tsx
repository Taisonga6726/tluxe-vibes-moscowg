import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { supabase } from '@/integrations/supabase/client';
import { Trash2, Star, Send, CheckCircle } from 'lucide-react';
import DiamondIcon from '@/components/DiamondIcon';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { formatFromPrice } from '@/lib/catalog';

const Cart = () => {
  const { items, removeItem, clearCart, totalPrice, allBenefits } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', telegram: '', comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Заполните имя и телефон');
      return;
    }
    if (items.length === 0) {
      toast.error('Корзина пуста');
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('orders').insert({
      customer_name: form.name.trim().slice(0, 100),
      phone: form.phone.trim().slice(0, 20),
      telegram: form.telegram.trim().slice(0, 50) || null,
      comment: form.comment.trim().slice(0, 500) || null,
      services: items.map(i => ({ id: i.service.id, name: i.service.name, price: i.service.price })),
      total: totalPrice,
    });

    setSubmitting(false);
    if (error) {
      toast.error('Ошибка отправки заявки');
      return;
    }

    setSubmitted(true);
    clearCart();
    setForm({ name: '', phone: '', telegram: '', comment: '' });
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md">
          <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
          <h2 className="font-display text-3xl text-3d-gold mb-4">Заявка отправлена!</h2>
          <p className="text-muted-foreground font-body mb-8">Мы свяжемся с вами в течение часа</p>
          <Link to="/catalog" className="inline-flex px-8 py-3 bg-primary text-primary-foreground rounded font-body tracking-widest uppercase text-sm">
            Вернуться в каталог
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-5xl">
        <h1 className="font-display text-4xl text-3d-gold mb-10 flex items-center gap-3">
          <DiamondIcon className="w-6 h-6" />
          Корзина
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-body text-lg mb-6">Корзина пуста</p>
            <Link to="/catalog" className="inline-flex px-8 py-3 bg-primary text-primary-foreground rounded font-body tracking-widest uppercase text-sm">
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Items */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <AnimatePresence>
                {items.map(item => (
                  <motion.div
                    key={item.service.id}
                    layout
                    exit={{ opacity: 0, x: -100 }}
                    className="glossy-black border border-border rounded-lg p-5 flex items-start justify-between gap-4"
                  >
                    <div className="flex-1">
                      <Link to={`/service/${item.service.id}`} className="font-display text-lg text-foreground hover:text-primary transition-colors">
                        {item.service.name}
                      </Link>
                      <p className="text-sm text-muted-foreground font-body mt-1 line-clamp-1">{item.service.description}</p>
                      <p className="text-xl font-display text-3d-gold mt-2">{formatFromPrice(item.service.price)}</p>
                    </div>
                    <button onClick={() => removeItem(item.service.id)} className="text-muted-foreground hover:text-destructive transition-colors p-2">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Benefits */}
              {allBenefits.length > 0 && (
                <div className="mt-6 p-6 rounded-lg glossy-black border border-primary/30">
                  <h3 className="font-display text-xl text-primary mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Ваши выгоды
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {allBenefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <DiamondIcon className="w-3 h-3 mt-1 shrink-0" />
                        <span className="text-sm text-foreground font-body">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order form */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 glossy-black border border-border rounded-lg p-6">
                <div className="flex items-baseline justify-between mb-6 pb-4 border-b border-border">
                  <span className="text-muted-foreground font-body">Итого:</span>
                  <span className="text-3xl font-display text-3d-gold">{formatFromPrice(totalPrice)}</span>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input
                    placeholder="Ваше имя *"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    maxLength={100}
                    required
                  />
                  <input
                    placeholder="Телефон *"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    maxLength={20}
                    required
                  />
                  <input
                    placeholder="Telegram"
                    value={form.telegram}
                    onChange={e => setForm(f => ({ ...f, telegram: e.target.value }))}
                    className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    maxLength={50}
                  />
                  <textarea
                    placeholder="Комментарий"
                    value={form.comment}
                    onChange={e => setForm(f => ({ ...f, comment: e.target.value }))}
                    className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none h-24"
                    maxLength={500}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded font-body font-semibold tracking-widest uppercase text-sm glow-gold hover:glow-gold-strong transition-all duration-300 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Отправка...' : 'Оставить заявку'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
