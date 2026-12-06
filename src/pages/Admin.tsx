import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { LogOut, Plus, Pencil, Trash2, Package, ClipboardList, ImageIcon, Upload } from 'lucide-react';
import { formatFromPrice, formatServiceNumber } from '@/lib/catalog';
import type { Tables } from '@/integrations/supabase/types';

type Service = Tables<'services'>;
type Order = Tables<'orders'>;

const statusLabels: Record<string, string> = { new: 'Новая', in_progress: 'В работе', done: 'Завершена' };
const statusColors: Record<string, string> = { new: 'bg-primary/20 text-primary', in_progress: 'bg-blue-500/20 text-blue-400', done: 'bg-green-500/20 text-green-400' };

const Admin = () => {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState<'orders' | 'services'>('orders');
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const qc = useQueryClient();

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setAuthed(Boolean(data.session));
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setAuthed(Boolean(session));
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Sign in with Supabase auth
    const { error } = await supabase.auth.signInWithPassword({
      email: 'admin@tgluxury.digital',
      password,
    });
    if (error) {
      toast.error('Неверный пароль');
      return;
    }
    setAuthed(true);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthed(false);
  };

  const { data: orders } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => {
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      return data || [];
    },
    enabled: authed,
  });

  const { data: services } = useQuery({
    queryKey: ['admin-services'],
    queryFn: async () => {
      const { data } = await supabase.from('services').select('*').eq('is_active', true).order('number');
      return data || [];
    },
    enabled: authed,
  });

  const updateOrderStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await supabase.from('orders').update({ status }).eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-orders'] }),
  });

  const saveService = useMutation({
    mutationFn: async (s: any) => {
      const payload = {
        number: s.number ? Number(s.number) : null,
        name: s.name!,
        description: s.description || '',
        price: Number(s.price) || 0,
        for_whom: s.for_whom || '',
        for_what: s.for_what || '',
        task: s.task || '',
        creates: s.creates || '',
        client_gets: s.client_gets || '',
        image_url: s.image_url || null,
      };
      const { error } = s.id
        ? await supabase.from('services').update(payload).eq('id', s.id)
        : await supabase.from('services').insert(payload);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-services'] });
      qc.invalidateQueries({ queryKey: ['services'] });
      qc.invalidateQueries({ queryKey: ['featured-services'] });
      qc.invalidateQueries({ queryKey: ['service'] });
      setEditingService(null);
      toast.success('Сохранено');
    },
    onError: () => toast.error('Не удалось сохранить услугу'),
  });

  const deleteService = useMutation({
    mutationFn: async (id: string) => {
      await supabase.from('services').delete().eq('id', id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-services'] });
      toast.success('Удалено');
    },
  });

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <form onSubmit={handleLogin} className="glossy-black border border-border rounded-lg p-8 w-full max-w-sm">
          <h2 className="font-display text-2xl text-3d-gold mb-6 text-center">Админ-панель</h2>
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm mb-4 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded font-body font-semibold tracking-widest uppercase text-sm">
            Войти
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl text-3d-gold">Админ-панель</h1>
          <button onClick={handleLogout} className="flex items-center gap-2 text-muted-foreground hover:text-primary font-body text-sm">
            <LogOut className="w-4 h-4" /> Выйти
          </button>
        </div>

        <div className="flex gap-4 mb-8">
          <button onClick={() => setTab('orders')} className={`flex items-center gap-2 px-5 py-2.5 rounded font-body text-sm ${tab === 'orders' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            <ClipboardList className="w-4 h-4" /> Заявки
          </button>
          <button onClick={() => setTab('services')} className={`flex items-center gap-2 px-5 py-2.5 rounded font-body text-sm ${tab === 'services' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            <Package className="w-4 h-4" /> Услуги
          </button>
        </div>

        {tab === 'orders' && (
          <div className="space-y-4">
            {orders?.map(o => (
              <div key={o.id} className="glossy-black border border-border rounded-lg p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-body font-semibold text-foreground">{o.customer_name}</p>
                    <p className="text-sm text-muted-foreground font-body">{o.phone} {o.telegram && `· ${o.telegram}`}</p>
                    {o.comment && <p className="text-sm text-muted-foreground font-body mt-1 italic">«{o.comment}»</p>}
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(o.services as Array<{ name: string; price: number }>).map((s, i) => (
                        <span key={i} className="text-xs bg-secondary px-2 py-1 rounded text-secondary-foreground font-body">{s.name}</span>
                      ))}
                    </div>
                    <p className="text-lg font-display text-3d-gold mt-2">{o.total.toLocaleString('ru-RU')} ₽</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-xs px-3 py-1 rounded font-body ${statusColors[o.status] || ''}`}>{statusLabels[o.status] || o.status}</span>
                    <select
                      value={o.status}
                      onChange={e => updateOrderStatus.mutate({ id: o.id, status: e.target.value })}
                      className="text-xs bg-input border border-border rounded px-2 py-1 text-foreground font-body"
                    >
                      <option value="new">Новая</option>
                      <option value="in_progress">В работе</option>
                      <option value="done">Завершена</option>
                    </select>
                    <span className="text-xs text-muted-foreground font-body">{new Date(o.created_at).toLocaleDateString('ru-RU')}</span>
                  </div>
                </div>
              </div>
            ))}
            {orders?.length === 0 && <p className="text-center text-muted-foreground font-body py-10">Заявок пока нет</p>}
          </div>
        )}

        {tab === 'services' && (
          <div>
            <button
              onClick={() => setEditingService({ number: (services?.length || 0) + 1, name: '', description: '', price: 0 })}
              className="mb-6 flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded font-body text-sm"
            >
              <Plus className="w-4 h-4" /> Добавить услугу
            </button>

            {editingService && (
              <ServiceForm
                key={editingService.id ?? "new"}
                service={editingService}
                onSave={s => saveService.mutate(s)}
                onCancel={() => setEditingService(null)}
              />
            )}

            <div className="space-y-4">
              {services?.map(s => {
                const imgSrc = s.image_url;
                return (
                  <div key={s.id} className="glossy-black border border-border rounded-lg p-5 flex items-center gap-4">
                    <div className="w-20 h-14 rounded overflow-hidden flex-shrink-0 bg-secondary/30">
                      {imgSrc ? (
                        <img src={imgSrc} alt={s.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-foreground">{s.name}</p>
                      <p className="text-xs text-muted-foreground font-body">{formatServiceNumber(s.number)} · {formatFromPrice(s.price)}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setEditingService(s)} className="p-2 text-muted-foreground hover:text-primary"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => { if (confirm('Удалить?')) deleteService.mutate(s.id); }} className="p-2 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const inputClass = 'w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary';

const textBlocks: { key: 'description' | 'for_whom' | 'for_what' | 'task' | 'creates' | 'client_gets'; label: string }[] = [
  { key: 'description', label: 'Краткое позиционирование' },
  { key: 'for_whom', label: 'Для кого' },
  { key: 'for_what', label: 'Для чего' },
  { key: 'task', label: 'Задача' },
  { key: 'creates', label: 'Что создаю' },
  { key: 'client_gets', label: 'Что получает заказчик' },
];

const ServiceForm = ({ service, onSave, onCancel }: { service: Partial<Service>; onSave: (s: any) => void; onCancel: () => void }) => {
  const [form, setForm] = useState<any>(service);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from('service-images').upload(fileName, file);
      if (error) throw error;
      const { data: urlData } = supabase.storage.from('service-images').getPublicUrl(fileName);
      setForm((f: any) => ({ ...f, image_url: urlData.publicUrl }));
      toast.success('Фото загружено');
    } catch (err: any) {
      toast.error('Ошибка загрузки: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glossy-black border border-primary/30 rounded-lg p-6 mb-6 space-y-4">
      {form.image_url && (
        <div className="relative w-full h-40 rounded overflow-hidden">
          <img src={form.image_url} alt="Превью" className="w-full h-full object-cover" />
          <button type="button" aria-label="Убрать фото" onClick={() => setForm((f: any) => ({ ...f, image_url: null }))} className="absolute top-2 right-2 w-6 h-6 bg-destructive/90 text-destructive-foreground rounded-full flex items-center justify-center text-xs">×</button>
        </div>
      )}

      <div className="flex gap-3">
        <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-secondary-foreground rounded font-body text-sm hover:bg-secondary/80 transition-colors disabled:opacity-50">
          <Upload className="w-4 h-4" />
          {uploading ? 'Загрузка...' : 'Загрузить фото услуги'}
        </button>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[8rem_1fr_10rem] gap-3">
        <label className="block">
          <span className="block text-xs text-muted-foreground font-body mb-1">Номер</span>
          <input type="number" min={1} value={form.number ?? ''} onChange={e => setForm((f: any) => ({ ...f, number: e.target.value }))} className={inputClass} />
        </label>
        <label className="block">
          <span className="block text-xs text-muted-foreground font-body mb-1">Название</span>
          <input value={form.name || ''} onChange={e => setForm((f: any) => ({ ...f, name: e.target.value }))} className={inputClass} />
        </label>
        <label className="block">
          <span className="block text-xs text-muted-foreground font-body mb-1">Цена «от», ₽</span>
          <input type="number" min={0} value={form.price || ''} onChange={e => setForm((f: any) => ({ ...f, price: Number(e.target.value) }))} className={inputClass} />
        </label>
      </div>

      {textBlocks.map(({ key, label }) => (
        <label key={key} className="block">
          <span className="block text-xs text-muted-foreground font-body mb-1">{label}</span>
          <textarea value={form[key] || ''} onChange={e => setForm((f: any) => ({ ...f, [key]: e.target.value }))} className={`${inputClass} h-24 resize-y`} />
        </label>
      ))}
      <p className="text-xs text-muted-foreground font-body">Пустые блоки на сайте не показываются.</p>

      <div className="flex gap-3">
        <button onClick={() => onSave(form)} disabled={!form.name?.trim()} className="px-6 py-2.5 bg-primary text-primary-foreground rounded font-body text-sm disabled:opacity-50">Сохранить</button>
        <button onClick={onCancel} className="px-6 py-2.5 bg-secondary text-secondary-foreground rounded font-body text-sm">Отмена</button>
      </div>
    </div>
  );
};

export default Admin;
