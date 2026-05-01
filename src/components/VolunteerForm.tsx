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
      <div className="vf-success">
        <div className="vf-success-icon">
          <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 5C30 5 12 18 12 36C12 46 20 55 30 55C40 55 48 46 48 36C48 18 30 5 30 5Z" fill="var(--bosque)" opacity=".15"/>
            <path d="M30 55V32M30 32C30 32 22 38 18 42M30 32C30 32 38 37 42 41" stroke="var(--bosque)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3>¡Bienvenido/a, {form.nombre}!</h3>
        <p>Tu solicitud fue recibida. Pronto te contactaremos con información sobre las próximas jornadas en <strong>{form.ciudad}</strong>.</p>
        <button
          className="vf-btn-reset"
          onClick={() => { setStep('form'); setForm({ nombre: '', email: '', ciudad: '', mensaje: '' }); }}
        >
          Registrar otro voluntario
        </button>
        <style>{`
          .vf-success { padding: 2.5rem 2.25rem 2.25rem; text-align: center; }
          .vf-success-icon { display: flex; justify-content: center; margin-bottom: 1.25rem; }
          .vf-success-icon svg { width: 64px; height: 64px; }
          .vf-success h3 { font-family: 'Fraunces', serif; font-size: 1.4rem; color: var(--texto); margin-bottom: .7rem; }
          .vf-success p  { color: var(--texto-suave); font-size: .95rem; margin-bottom: 1.75rem; line-height: 1.7; }
          .vf-success strong { color: var(--bosque); }
          .vf-btn-reset {
            background: var(--bosque);
            color: var(--pergamino);
            border: none;
            padding: .75rem 2rem;
            border-radius: 999px;
            font-family: 'DM Sans', sans-serif;
            font-size: .93rem;
            font-weight: 600;
            cursor: pointer;
            transition: opacity .2s, transform .2s;
          }
          .vf-btn-reset:hover { opacity: .85; transform: translateY(-1px); }
        `}</style>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="vf-form">
      <div className="vf-row">
        <div className="vf-field">
          <label htmlFor="nombre">Nombre completo *</label>
          <input
            id="nombre" name="nombre" type="text" required
            placeholder="Tu nombre completo"
            value={form.nombre} onChange={handleChange}
          />
        </div>
        <div className="vf-field">
          <label htmlFor="email">Correo electrónico *</label>
          <input
            id="email" name="email" type="email" required
            placeholder="tu@correo.com"
            value={form.email} onChange={handleChange}
          />
        </div>
      </div>
      <div className="vf-field">
        <label htmlFor="ciudad">Ciudad de interés *</label>
        <select id="ciudad" name="ciudad" required value={form.ciudad} onChange={handleChange}>
          <option value="">Selecciona una ciudad...</option>
          {ciudades.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="vf-field">
        <label htmlFor="mensaje">¿Por qué quieres unirte?</label>
        <textarea
          id="mensaje" name="mensaje" rows={4}
          placeholder="Cuéntanos tu motivación..."
          value={form.mensaje} onChange={handleChange}
        />
      </div>
      <button
        type="submit"
        className={`vf-submit ${loading ? 'loading' : ''}`}
        disabled={loading}
      >
        {loading ? 'Enviando...' : 'Unirme como voluntario'}
      </button>

      <style>{`
        .vf-form {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          padding: 2rem 2.25rem 2.25rem;
        }
        .vf-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.1rem;
        }
        .vf-field {
          display: flex;
          flex-direction: column;
          gap: .4rem;
        }
        label {
          font-size: .85rem;
          font-weight: 600;
          color: var(--texto);
          letter-spacing: .01em;
        }
        input, select, textarea {
          padding: .75rem 1rem;
          border: 1.5px solid var(--arena);
          border-radius: .9rem;
          font-family: 'DM Sans', sans-serif;
          font-size: .93rem;
          color: var(--texto);
          background: var(--pergamino);
          transition: border-color .2s, box-shadow .2s;
          outline: none;
          appearance: none;
        }
        input::placeholder, textarea::placeholder { color: var(--texto-suave); opacity: .6; }
        input:focus, select:focus, textarea:focus {
          border-color: var(--bosque);
          box-shadow: 0 0 0 3px rgba(28, 61, 40, .1);
        }
        textarea { resize: vertical; }
        .vf-submit {
          align-self: flex-start;
          background: var(--terracota);
          color: var(--pergamino);
          border: none;
          padding: .85rem 2.5rem;
          border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: .95rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform .2s, box-shadow .2s, opacity .2s;
          letter-spacing: .01em;
          margin-top: .25rem;
        }
        .vf-submit:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(194, 93, 56, .3); }
        .vf-submit.loading { opacity: .7; cursor: not-allowed; }
        @media (max-width: 600px) {
          .vf-row { grid-template-columns: 1fr; }
          .vf-submit { align-self: stretch; text-align: center; }
          .vf-form { padding: 1.5rem; }
        }
      `}</style>
    </form>
  );
}
