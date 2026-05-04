import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

const stats: Stat[] = [
  {
    value: 45,
    suffix: "",
    label: "Bolsas de basura",
    detail: "recolectadas en la 1ª jornada",
  },
  {
    value: 1,
    suffix: "ª",
    label: "Jornada ambiental",
    detail: "realizada el 1 de marzo, 2026",
  },
  {
    value: 2,
    suffix: "",
    label: "Aliados estratégicos",
    detail: "organizaciones comprometidas",
  },
  {
    value: 6,
    suffix: "",
    label: "Municipios en expansión",
    detail: "en el Valle del Cauca",
  },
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
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else setCount(Math.floor(current));
          }, duration / steps);
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function ImpactCounter() {
  return (
    <section className="eco-impacto" id="impacto">
      <div className="eco-wave-top" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C300,80 700,0 1000,40 C1200,65 1350,50 1440,35 L1440,0 L0,0 Z"
            fill="var(--pergamino)"
          />
        </svg>
      </div>

      <div className="eco-container">
        <div className="eco-header">
          <span className="eco-tag">Nuestro impacto</span>
          <h2 className="eco-title">Números que hablan por sí solos</h2>
          <p className="eco-sub">
            Desde la primera jornada en la antigua terminal de Tuluá, los
            resultados demuestran que la acción colectiva transforma.
          </p>
        </div>
        <div className="eco-grid">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="eco-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="eco-num">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="eco-label">{s.label}</p>
              <p className="eco-detail">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="eco-wave-bottom" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C200,80 500,10 800,50 C1050,80 1280,30 1440,45 L1440,80 L0,80 Z"
            fill="var(--pergamino)"
          />
        </svg>
      </div>

      <style>{`
        .eco-impacto {
          position: relative;
          background: var(--bosque);
          padding: 0;
          overflow: hidden;
        }
        .eco-wave-top,
        .eco-wave-bottom {
          line-height: 0;
          display: block;
        }
        .eco-wave-top svg,
        .eco-wave-bottom svg {
          width: 100%;
          height: 80px;
          display: block;
        }
        .eco-container {
          padding: 4rem 1.5rem 4.5rem;
          max-width: 1100px;
          margin-inline: auto;
        }
        .eco-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }
        .eco-tag {
          display: inline-block;
          background: rgba(200, 222, 202, .2);
          color: var(--salvia-suave);
          font-size: .72rem;
          font-weight: 600;
          padding: .3rem .9rem;
          border-radius: 999px;
          text-transform: uppercase;
          letter-spacing: .09em;
          margin-bottom: 1rem;
          border: 1px solid rgba(200, 222, 202, .25);
        }
        .eco-title {
          font-family: 'Fraunces', Georgia, serif;
          font-size: clamp(1.9rem, 4vw, 2.8rem);
          color: var(--pergamino);
          font-weight: 600;
          margin-bottom: .9rem;
          letter-spacing: -.01em;
        }
        .eco-sub {
          color: rgba(240, 234, 216, .65);
          font-size: 1rem;
          max-width: 520px;
          margin-inline: auto;
          line-height: 1.75;
        }
        .eco-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
        }
        .eco-card {
          background: var(--crema);
          border-radius: 1.75rem;
          padding: 2.5rem 2rem;
          text-align: center;
          border: 1px solid var(--arena);
          transition: transform .25s, box-shadow .25s;
          position: relative;
          overflow: hidden;
        }
        .eco-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(28,61,40,.04) 0%, transparent 60%);
          pointer-events: none;
        }
        .eco-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 48px rgba(13, 28, 19, .25);
        }
        .eco-num {
          font-family: 'Fraunces', Georgia, serif;
          font-size: 3.8rem;
          font-weight: 700;
          color: var(--terracota);
          line-height: 1;
          margin-bottom: .6rem;
          letter-spacing: -.03em;
        }
        .eco-label {
          font-weight: 600;
          color: var(--texto);
          font-size: 1rem;
          margin-bottom: .3rem;
        }
        .eco-detail {
          font-size: .82rem;
          color: var(--texto-suave);
          margin: 0;
        }
      `}</style>
    </section>
  );
}
