import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { LogOut, Plus, Pencil, Trash2, Package, ClipboardList, ImageIcon, Upload, Images, Video } from 'lucide-react';
import { getServiceImage } from '@/lib/serviceImages';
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
    const s = sessionStorage.getItem('tg-admin');
    if (s === 'true') setAuthed(true);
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
    sessionStorage.setItem('tg-admin', 'true');
    setAuthed(true);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    sessionStorage.removeItem('tg-admin');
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
      const { data } = await supabase.from('services').select('*').order('created_at');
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
        name: s.name!,
        description: s.description!,
        category: s.category!,
        price: s.price!,
        benefits: s.benefits!,
        image_url: s.image_url || null,
        case_screenshots: s.case_screenshots || [],
        case_video_url: s.case_video_url || null,
      };
      if (s.id) {
        await supabase.from('services').update(payload).eq('id', s.id);
      } else {
        await supabase.from('services').insert(payload);
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-services'] });
      setEditingService(null);
      toast.success('Сохранено');
    },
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
              onClick={() => setEditingService({ name: '', description: '', category: 'development', price: 0, benefits: [] })}
              className="mb-6 flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded font-body text-sm"
            >
              <Plus className="w-4 h-4" /> Добавить услугу
            </button>

            {editingService && (
              <ServiceForm
                service={editingService}
                onSave={s => saveService.mutate(s)}
                onCancel={() => setEditingService(null)}
              />
            )}

            <div className="space-y-4">
              {services?.map(s => {
                const imgSrc = s.image_url || getServiceImage(s.name);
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
                      <p className="text-xs text-muted-foreground font-body">{s.category} · {s.price.toLocaleString('ru-RU')} ₽</p>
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

const ServiceForm = ({ service, onSave, onCancel }: { service: Partial<Service> & { case_screenshots?: any; case_video_url?: string | null }; onSave: (s: any) => void; onCancel: () => void }) => {
  const [form, setForm] = useState<any>(service);
  const [benefitsText, setBenefitsText] = useState((service.benefits || []).join('\n'));
  const [uploading, setUploading] = useState(false);
  const [uploadingCase, setUploadingCase] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const caseFileRef = useRef<HTMLInputElement>(null);
  const videoFileRef = useRef<HTMLInputElement>(null);
  const imgPreview = form.image_url || getServiceImage(form.name || '');
  const caseScreenshots: { src: string; caption: string }[] = form.case_screenshots || [];

  const uploadFile = async (file: File): Promise<string> => {
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from('service-images').upload(fileName, file);
    if (error) throw error;
    const { data: urlData } = supabase.storage.from('service-images').getPublicUrl(fileName);
    return urlData.publicUrl;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setForm((f: any) => ({ ...f, image_url: url }));
      toast.success('Фото загружено');
    } catch (err: any) {
      toast.error('Ошибка загрузки: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleCaseUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingCase(true);
    try {
      const newShots: { src: string; caption: string }[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadFile(file);
        newShots.push({ src: url, caption: file.name.replace(/\.[^.]+$/, '') });
      }
      setForm((f: any) => ({ ...f, case_screenshots: [...(f.case_screenshots || []), ...newShots] }));
      toast.success(`Загружено ${newShots.length} фото кейса`);
    } catch (err: any) {
      toast.error('Ошибка загрузки: ' + err.message);
    } finally {
      setUploadingCase(false);
      if (caseFileRef.current) caseFileRef.current.value = '';
    }
  };

  const removeCaseShot = (idx: number) => {
    setForm((f: any) => ({ ...f, case_screenshots: (f.case_screenshots || []).filter((_: any, i: number) => i !== idx) }));
  };

  const updateCaseCaption = (idx: number, caption: string) => {
    setForm((f: any) => {
      const shots = [...(f.case_screenshots || [])];
      shots[idx] = { ...shots[idx], caption };
      return { ...f, case_screenshots: shots };
    });
  };

  return (
    <div className="glossy-black border border-primary/30 rounded-lg p-6 mb-6 space-y-4">
      {imgPreview && (
        <div className="w-full h-40 rounded overflow-hidden">
          <img src={imgPreview} alt="Превью" className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex gap-3">
        <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-secondary-foreground rounded font-body text-sm hover:bg-secondary/80 transition-colors disabled:opacity-50">
          <Upload className="w-4 h-4" />
          {uploading ? 'Загрузка...' : 'Загрузить фото услуги'}
        </button>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
        <input placeholder="или вставьте URL изображения" value={form.image_url || ''} onChange={e => setForm((f: any) => ({ ...f, image_url: e.target.value }))} className="flex-1 px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
      </div>

      <input placeholder="Название" value={form.name || ''} onChange={e => setForm((f: any) => ({ ...f, name: e.target.value }))} className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
      <textarea placeholder="Описание" value={form.description || ''} onChange={e => setForm((f: any) => ({ ...f, description: e.target.value }))} className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm h-24 resize-none focus:outline-none focus:ring-1 focus:ring-primary" />
      <select value={form.category || 'development'} onChange={e => setForm((f: any) => ({ ...f, category: e.target.value }))} className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary">
        <option value="development">Разработка сайтов</option>
        <option value="ai">AI / Vibe-coding</option>
        <option value="digital">Полный цикл digital</option>
      </select>
      <input type="number" placeholder="Цена" value={form.price || ''} onChange={e => setForm((f: any) => ({ ...f, price: Number(e.target.value) }))} className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
      <textarea placeholder="Выгоды (каждая с новой строки)" value={benefitsText} onChange={e => { setBenefitsText(e.target.value); setForm((f: any) => ({ ...f, benefits: e.target.value.split('\n').filter(Boolean) })); }} className="w-full px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm h-24 resize-none focus:outline-none focus:ring-1 focus:ring-primary" />

      {/* Case Screenshots Section */}
      <div className="border border-border rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-body font-semibold text-sm text-foreground flex items-center gap-2">
            <Images className="w-4 h-4 text-primary" /> Фото кейса (скриншоты страниц)
          </h4>
          <button type="button" onClick={() => caseFileRef.current?.click()} disabled={uploadingCase} className="flex items-center gap-2 px-3 py-1.5 bg-primary/20 text-primary rounded font-body text-xs hover:bg-primary/30 transition-colors disabled:opacity-50">
            <Upload className="w-3 h-3" />
            {uploadingCase ? 'Загрузка...' : 'Загрузить фото кейса'}
          </button>
          <input ref={caseFileRef} type="file" accept="image/*" multiple onChange={handleCaseUpload} className="hidden" />
        </div>

        {caseScreenshots.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {caseScreenshots.map((shot, idx) => (
              <div key={idx} className="relative group rounded overflow-hidden border border-border">
                <img src={shot.src} alt={shot.caption} className="w-full h-28 object-cover" />
                <button onClick={() => removeCaseShot(idx)} className="absolute top-1 right-1 w-6 h-6 bg-destructive/90 text-destructive-foreground rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">×</button>
                <input value={shot.caption} onChange={e => updateCaseCaption(idx, e.target.value)} placeholder="Подпись" className="w-full px-2 py-1 bg-input border-t border-border text-foreground font-body text-xs focus:outline-none" />
              </div>
            ))}
          </div>
        )}
        {caseScreenshots.length === 0 && <p className="text-xs text-muted-foreground font-body">Нет загруженных фото кейса</p>}
      </div>

      {/* Case Video Section */}
      <div className="border border-border rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-body font-semibold text-sm text-foreground flex items-center gap-2">
            <Video className="w-4 h-4 text-primary" /> Видео кейса
          </h4>
          <button type="button" onClick={() => videoFileRef.current?.click()} disabled={uploadingVideo} className="flex items-center gap-2 px-3 py-1.5 bg-primary/20 text-primary rounded font-body text-xs hover:bg-primary/30 transition-colors disabled:opacity-50">
            <Upload className="w-3 h-3" />
            {uploadingVideo ? 'Загрузка...' : 'Загрузить видео'}
          </button>
          <input ref={videoFileRef} type="file" accept="video/mp4,video/webm,video/mov" onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (file.size > 20 * 1024 * 1024) {
              toast.error('Видео слишком большое. Максимум 20 МБ');
              return;
            }
            setUploadingVideo(true);
            try {
              const url = await uploadFile(file);
              setForm((f: any) => ({ ...f, case_video_url: url }));
              toast.success('Видео загружено');
            } catch (err: any) {
              toast.error('Ошибка загрузки: ' + err.message);
            } finally {
              setUploadingVideo(false);
              if (videoFileRef.current) videoFileRef.current.value = '';
            }
          }} className="hidden" />
        </div>
        {form.case_video_url && (
          <div className="relative rounded overflow-hidden border border-border">
            <video src={form.case_video_url} className="w-full h-40 object-cover" muted />
            <button onClick={() => setForm((f: any) => ({ ...f, case_video_url: null }))} className="absolute top-2 right-2 w-6 h-6 bg-destructive/90 text-destructive-foreground rounded-full flex items-center justify-center text-xs">×</button>
          </div>
        )}
        {!form.case_video_url && (
          <div className="flex gap-3">
            <input placeholder="или вставьте URL видео" value={form.case_video_url || ''} onChange={e => setForm((f: any) => ({ ...f, case_video_url: e.target.value || null }))} className="flex-1 px-4 py-3 bg-input border border-border rounded text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
        )}
        <p className="text-xs text-muted-foreground font-body">MP4, до 20 МБ, 15–30 сек, 720p</p>
      </div>

      <div className="flex gap-3">
        <button onClick={() => onSave(form)} className="px-6 py-2.5 bg-primary text-primary-foreground rounded font-body text-sm">Сохранить</button>
        <button onClick={onCancel} className="px-6 py-2.5 bg-secondary text-secondary-foreground rounded font-body text-sm">Отмена</button>
      </div>
    </div>
  );
};

export default Admin;
