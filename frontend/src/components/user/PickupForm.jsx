import { useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, Camera, CheckCircle2, Clock3, MapPin, PackageCheck, Sparkles } from 'lucide-react';

const rupiah = (amount) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export default function PickupForm({ onBack, onSubmit, error }) {
  const [liters, setLiters] = useState('15');
  const [photoName, setPhotoName] = useState('');
  const [form, setForm] = useState({ address: '', scheduledAt: '', note: '' });
  const reward = useMemo(() => (Number(liters) || 0) * 6000, [liters]);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    await onSubmit({ ...form, estimatedLiters: Number(liters), photoName });
  }

  return (
    <div className="pickup-page">
      <button className="back-link" onClick={onBack}><ArrowLeft size={18} /> Kembali</button>
      <div className="pickup-hero">
        <div className="pickup-hero-icon"><PackageCheck size={26} /></div>
        <span className="eyebrow">LAYANAN JEMPUT</span>
        <h1>Minyakmu, kami jemput.</h1>
        <p>Untuk setoran lebih dari 10 liter, tim Lenteura siap datang ke rumah.</p>
      </div>
      <form className="pickup-form" onSubmit={submit}>
        <label className="field-label">Estimasi minyak <span className="required">Min. 11 liter</span></label>
        <div className="liter-input"><input type="number" min="11" step="1" required value={liters} onChange={(event) => setLiters(event.target.value)} /><span>liter</span></div>
        <div className="reward-estimate">
          <div className="estimate-icon"><Sparkles size={18} /></div>
          <div><small>Estimasi saldo yang kamu dapat</small><strong>{rupiah(reward)}</strong></div>
          <span className="rate">Rp6.000/L</span>
        </div>
        <label className="field-label" htmlFor="address">Alamat penjemputan</label>
        <div className="input-with-icon"><MapPin size={18} /><textarea id="address" name="address" rows="2" placeholder="Nama jalan, nomor rumah, kecamatan" required value={form.address} onChange={update} /></div>
        <label className="field-label" htmlFor="scheduledAt">Waktu yang diinginkan</label>
        <div className="date-fields">
          <div className="input-with-icon"><CalendarDays size={18} /><input id="scheduledAt" name="scheduledAt" type="date" required value={form.scheduledAt} onChange={update} /></div>
          <div className="input-with-icon"><Clock3 size={18} /><select aria-label="Pilih waktu" value={form.time || ''} onChange={(event) => setForm({ ...form, time: event.target.value })} required><option value="">Jam</option><option>09:00</option><option>10:00</option><option>13:00</option><option>14:00</option><option>16:00</option></select></div>
        </div>
        <label className="field-label" htmlFor="note">Catatan untuk petugas <span className="optional">Opsional</span></label>
        <textarea className="textarea-plain" id="note" name="note" rows="2" placeholder="Contoh: minyak dalam 2 jeriken di teras" value={form.note} onChange={update} />
        <label className="field-label">Foto minyak <span className="optional">Opsional</span></label>
        <label className="upload-box"><Camera size={20} /><span>{photoName || 'Tambahkan foto kondisi minyak'}</span><input type="file" accept="image/*" onChange={(event) => setPhotoName(event.target.files?.[0]?.name || '')} /></label>
        <div className="pickup-note"><CheckCircle2 size={16} /><span>Penjemputan gratis. Saldo masuk setelah minyak ditimbang petugas.</span></div>
        {error && <div className="inline-error">{error}</div>}
        <button className="button button-primary button-block" type="submit">Jadwalkan penjemputan</button>
      </form>
    </div>
  );
}
