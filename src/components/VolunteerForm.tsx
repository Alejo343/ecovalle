import { useState } from 'react';

type Step = 'form' | 'success';

export default function VolunteerForm() {
  const [step, setStep] = useState<Step>('form');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', ciudad: '', mensaje: '' });

  const ciudades = ['Tuluá', 'Cali', 'Palmira', 'Buga', 'Cartago', 'Candelaria', 'Otra'];

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep('success'); }, 1200);
  }

  if (step === 'success') {
    return (
      <div className="success">
        <div className="success-icon">🌿</div>
        <h3>¡Bienvenido/a a Ecovalle, {form.nombre}!</h3>
        <p>Tu solicitud fue recibida. Pronto te contactaremos con información sobre las próximas jornadas en {form.ciudad}.</p>
        <button className="btn btn-primary" onClick={() => { setStep('form'); setForm({ nombre: '', email: '', ciudad: '', mensaje: '' }); }}>
          Registrar otro voluntario
        </button>
        <style>{`
          .success { text-align: center; padding: 3rem 2rem; }
          .success-icon { font-size: 4rem; margin-bottom: 1rem; }
          .success h3   { font-size: 1.4rem; margin-bottom: .75rem; }
          .success p    { color: var(--gris); margin-bottom: 2rem; }
        `}</style>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="volunteer-form">
      <div className="form-row">
        <div className="field">
          <label htmlFor="nombre">Nombre completo *</label>
          <input id="nombre" name="nombre" type="text" required placeholder="Tu nombre"
            value={form.nombre} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="email">Correo electrónico *</label>
          <input id="email" name="email" type="email" required placeholder="tu@correo.com"
            value={form.email} onChange={handleChange} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="ciudad">Ciudad de interés *</label>
        <select id="ciudad" name="ciudad" required value={form.ciudad} onChange={handleChange}>
          <option value="">Selecciona una ciudad...</option>
          {ciudades.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="mensaje">¿Por qué quieres unirte?</label>
        <textarea id="mensaje" name="mensaje" rows={4} placeholder="Cuéntanos tu motivación..."
          value={form.mensaje} onChange={handleChange} />
      </div>
      <button type="submit" className={`btn btn-primary submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
        {loading ? 'Enviando...' : 'Unirme como voluntario'}
      </button>
      <style>{`
        .volunteer-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        .field { display: flex; flex-direction: column; gap: .4rem; }
        label  { font-size: .9rem; font-weight: 600; color: var(--texto); }
        input, select, textarea {
          padding: .75rem 1rem;
          border: 1.5px solid #d1d5db;
          border-radius: .75rem;
          font-family: inherit;
          font-size: .95rem;
          color: var(--texto);
          background: var(--blanco);
          transition: border-color .15s, box-shadow .15s;
          outline: none;
        }
        input:focus, select:focus, textarea:focus {
          border-color: var(--verde);
          box-shadow: 0 0 0 3px rgba(45,122,58,.12);
        }
        textarea { resize: vertical; }
        .submit-btn { align-self: flex-start; padding: .85rem 2.5rem; }
        .submit-btn.loading { opacity: .7; cursor: not-allowed; }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr; }
          .submit-btn { align-self: stretch; text-align: center; }
        }
      `}</style>
    </form>
  );
}
