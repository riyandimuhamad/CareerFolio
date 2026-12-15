import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Check, Eye } from 'lucide-react';
import SEO from '../components/common/SEO';
import { PACKAGES, categoryById, formatRupiah, packageById } from '../data/catalog';
import { CATEGORY_FIELDS } from '../data/orderFields';
import { templateById } from '../data/templates';
import { api } from '../lib/api';
import { track } from '../lib/track';
import { cn } from '../lib/utils';

const input = 'w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/15';

function Field({ id, label, hint, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-900 mb-1.5">
        {label} {required && <span className="text-red-700" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-xs text-gray-600">{hint}</p>}
    </div>
  );
}

const Order = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const template = templateById(params.get('template') || '');
  const [packageId, setPackageId] = useState(packageById(params.get('paket')) ? params.get('paket') : 'fresh-graduate');
  const [form, setForm] = useState({ name: '', email: '', phone: '', university: '', major: template?.major || '', year: '', bio: '', linkedin: '', assetsLink: '', website: '' });
  const [details, setDetails] = useState({});
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const fields = useMemo(() => (template ? CATEGORY_FIELDS[template.category] || [] : []), [template]);
  const category = template ? categoryById(template.category) : null;
  const pkg = packageById(packageId);

  useEffect(() => {
    if (template) track('order_form', template.id);
  }, [template]);

  if (!template) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <SEO title="Pesan Portofolio | CareerFolio" noindex />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Pilih template dulu</h1>
        <p className="text-gray-600 mb-8">Form pesanan menyesuaikan jurusan dari template yang kamu pilih.</p>
        <Link to="/catalog" className="inline-flex rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white">Buka katalog</Link>
      </div>
    );
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setDetail = (k, v) => setDetails((d) => ({ ...d, [k]: v }));
  const toggleMulti = (k, opt) =>
    setDetails((d) => {
      const cur = Array.isArray(d[k]) ? d[k] : [];
      return { ...d, [k]: cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt] };
    });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const result = await api.createOrder({ ...form, details, consent, templateId: template.id, packageId });
      sessionStorage.setItem('cf_last_order', JSON.stringify(result));
      navigate('/order/success');
    } catch (err) {
      setError(err.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-gray-50 py-12 sm:py-16">
      <SEO title={`Pesan ${template.name} | CareerFolio`} noindex />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link to={`/preview/${template.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900 mb-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali ke preview
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">Pesan portofolio</h1>
        <p className="mt-3 text-gray-700">
          Isi data seperlunya dulu. Yang belum lengkap bisa dikirim nanti lewat WhatsApp, termasuk foto dan dokumen. Kamu belum membayar apa pun di langkah ini.
        </p>

        <div className="mt-8 rounded-2xl bg-gray-900 text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-300">Template</p>
            <p className="text-lg font-bold">{template.name}</p>
            <p className="text-sm text-gray-300">{template.major} · {category?.name}</p>
          </div>
          <Link to={`/preview/${template.id}`} className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20">
            <Eye className="h-4 w-4" aria-hidden="true" /> Lihat lagi
          </Link>
        </div>

        {error && (
          <div role="alert" className="mt-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" /> {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-8 space-y-10" noValidate={false}>
          <fieldset>
            <legend className="text-lg font-bold text-gray-900 mb-4">1. Pilih paket</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {PACKAGES.map((p) => (
                <label
                  key={p.id}
                  className={cn(
                    'relative cursor-pointer rounded-xl border-2 bg-white p-4 transition-colors focus-within:ring-2 focus-within:ring-gray-900/20',
                    packageId === p.id ? 'border-gray-900' : 'border-gray-200 hover:border-gray-400'
                  )}
                >
                  <input type="radio" name="paket" value={p.id} checked={packageId === p.id} onChange={() => setPackageId(p.id)} className="sr-only" />
                  <span className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">{p.name}</span>
                    {packageId === p.id && <Check className="h-5 w-5 text-gray-900" aria-hidden="true" />}
                  </span>
                  <span className="mt-1 block text-xl font-extrabold text-gray-900">{formatRupiah(p.price)}</span>
                  <span className="mt-1 block text-xs text-gray-600">{p.revisions}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="text-lg font-bold text-gray-900 mb-4">2. Data diri</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="f-name" label="Nama lengkap (beserta gelar bila ada)" required>
                <input id="f-name" className={input} value={form.name} onChange={set('name')} autoComplete="name" required maxLength={120} />
              </Field>
              <Field id="f-phone" label="Nomor WhatsApp" required hint="Kami menghubungi lewat nomor ini.">
                <input id="f-phone" className={input} value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" required aria-describedby="f-phone-hint" />
              </Field>
              <Field id="f-email" label="Email" required>
                <input id="f-email" type="email" className={input} value={form.email} onChange={set('email')} autoComplete="email" required maxLength={120} />
              </Field>
              <Field id="f-linkedin" label="LinkedIn (opsional)">
                <input id="f-linkedin" className={input} value={form.linkedin} onChange={set('linkedin')} placeholder="https://linkedin.com/in/..." maxLength={300} />
              </Field>
              <Field id="f-univ" label="Universitas" required>
                <input id="f-univ" className={input} value={form.university} onChange={set('university')} required maxLength={120} />
              </Field>
              <Field id="f-major" label="Jurusan / program studi" required>
                <input id="f-major" className={input} value={form.major} onChange={set('major')} required maxLength={120} />
              </Field>
              <Field id="f-year" label="Tahun angkatan" required>
                <input id="f-year" className={input} value={form.year} onChange={set('year')} inputMode="numeric" placeholder="2021" required maxLength={4} pattern="(19|20)\d{2}" />
              </Field>
            </div>
            <Field id="f-bio" label="Bio singkat" required hint="2–4 kalimat tentang dirimu: fokus bidang, pengalaman paling kuat, dan arah karier.">
              <textarea id="f-bio" rows={4} className={input} value={form.bio} onChange={set('bio')} required maxLength={800} aria-describedby="f-bio-hint" />
            </Field>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="text-lg font-bold text-gray-900 mb-1">3. Isi khusus {category?.short || 'jurusan'}</legend>
            <p className="text-sm text-gray-600 -mt-1 mb-4">Tulis apa adanya. Kami yang merapikan bahasanya, tanpa menambah klaim yang tidak kamu berikan.</p>
            {fields.map((f) => {
              const id = `d-${f.key}`;
              const describedBy = f.hint ? `${id}-hint` : undefined;
              if (f.type === 'multi') {
                const cur = Array.isArray(details[f.key]) ? details[f.key] : [];
                return (
                  <fieldset key={f.key}>
                    <legend className="block text-sm font-semibold text-gray-900 mb-2">
                      {f.label} {f.required && <span className="text-red-700" aria-hidden="true">*</span>}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {f.options.map((opt) => (
                        <label key={opt} className={cn('cursor-pointer rounded-full border px-3.5 py-1.5 text-sm focus-within:ring-2 focus-within:ring-gray-900/20', cur.includes(opt) ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-300 bg-white text-gray-800 hover:border-gray-500')}>
                          <input type="checkbox" className="sr-only" checked={cur.includes(opt)} onChange={() => toggleMulti(f.key, opt)} />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                );
              }
              return (
                <Field key={f.key} id={id} label={f.label} hint={f.hint} required={f.required}>
                  {f.type === 'select' ? (
                    <select id={id} className={input} value={details[f.key] || ''} onChange={(e) => setDetail(f.key, e.target.value)} required={f.required} aria-describedby={describedBy}>
                      <option value="">Pilih…</option>
                      {f.options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : f.type === 'textarea' ? (
                    <textarea id={id} rows={4} className={input} value={details[f.key] || ''} onChange={(e) => setDetail(f.key, e.target.value)} required={f.required} maxLength={2000} aria-describedby={describedBy} />
                  ) : (
                    <input id={id} className={input} value={details[f.key] || ''} onChange={(e) => setDetail(f.key, e.target.value)} required={f.required} maxLength={120} aria-describedby={describedBy} />
                  )}
                </Field>
              );
            })}
            <Field id="f-assets" label="Tautan folder foto & dokumen (opsional)" hint="Google Drive/OneDrive dengan akses 'siapa saja yang punya tautan'. Bisa juga dikirim belakangan lewat WhatsApp.">
              <input id="f-assets" className={input} value={form.assetsLink} onChange={set('assetsLink')} placeholder="https://drive.google.com/..." maxLength={500} aria-describedby="f-assets-hint" />
            </Field>
          </fieldset>

          {/* Jebakan bot: disembunyikan dari manusia */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
            <label>Website <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Total ({pkg?.name})</span>
              <span className="text-2xl font-extrabold text-gray-900">{formatRupiah(pkg?.price)}</span>
            </div>
            <label className="flex gap-3 text-sm text-gray-800">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-400" required />
              <span>
                Saya setuju data ini dipakai untuk membuat portofolio saya sesuai <Link to="/privasi" className="underline">Kebijakan Privasi</Link> dan <Link to="/syarat" className="underline">Syarat & Ketentuan</Link>.
              </span>
            </label>
            <button type="submit" disabled={busy || !consent} className="w-full rounded-xl bg-gray-900 py-3.5 font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50">
              {busy ? 'Mengirim…' : 'Kirim pesanan'}
            </button>
            <p className="text-xs text-gray-600 text-center">Pembayaran dilakukan setelah admin mengonfirmasi pesananmu.</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Order;
