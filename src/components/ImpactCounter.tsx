import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

const stats: Stat[] = [
  { value: 45,  suffix: '',  label: 'Bolsas de basura recolectadas', icon: '🗑️' },
  { value: 1,   suffix: 'a', label: 'Jornada ambiental realizada',   icon: '🌿' },
  { value: 2,   suffix: '',  label: 'Organizaciones aliadas',         icon: '🤝' },
  { value: 6,   suffix: '',  label: 'Ciudades en plan de expansión',  icon: '📍' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) { setCount(value); clearInterval(timer); }
            else setCount(Math.floor(current));
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function ImpactCounter() {
  return (
    <section className="impacto" id="impacto">
      <div className="container">
        <div className="header">
          <span className="tag">Nuestro impacto</span>
          <h2 className="section-title">Números que hablan por sí solos</h2>
          <p className="section-sub">
            Desde la primera jornada el 1 de marzo en la antigua terminal de Tuluá,
            los resultados demuestran que la acción colectiva transforma.
          </p>
        </div>
        <div className="grid">
          {stats.map((s) => (
            <div key={s.label} className="card">
              <div className="card-icon">{s.icon}</div>
              <div className="card-num">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="card-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .impacto {
          background: linear-gradient(135deg, var(--verde) 0%, #1b5e20 100%);
          color: #fff;
        }
        .impacto .tag { background: rgba(255,255,255,.2); color: #fff; }
        .impacto .section-title { color: #fff; }
        .impacto .section-sub   { color: rgba(255,255,255,.8); margin-top: .5rem; }
        .impacto .header        { text-align: center; margin-bottom: 3.5rem; }
        .impacto .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }
        .card {
          background: rgba(255,255,255,.1);
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 1rem;
          padding: 2rem 1.5rem;
          text-align: center;
          backdrop-filter: blur(4px);
          transition: transform .2s;
        }
        .card:hover { transform: translateY(-4px); }
        .card-icon  { font-size: 2.2rem; margin-bottom: .75rem; }
        .card-num   { font-size: 3rem; font-weight: 700; font-family: 'Playfair Display', serif; line-height: 1; margin-bottom: .5rem; color: var(--acento); }
        .card-label { font-size: .9rem; opacity: .85; }
      `}</style>
    </section>
  );
}
