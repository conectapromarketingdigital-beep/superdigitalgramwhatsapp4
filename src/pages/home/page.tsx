import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "5575988270687";
const WHATSAPP_MESSAGE =
  "Olá! Vim pelo anúncio e quero impulsionar meu perfil. Pode me explicar como funciona?";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const STEPS = [
  { label: "Abrindo o WhatsApp…", sub: "Iniciando conexão com a equipe" },
  { label: "Conectando você…", sub: "Preparando sua conversa" },
  { label: "Quase lá!", sub: "Um atendente já vai falar com você 😉" },
];

export default function Home() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const s1 = setTimeout(() => setStep(1), 900);
    const s2 = setTimeout(() => setStep(2), 1900);
    const redirect = setTimeout(() => {
      window.location.href = WHATSAPP_URL;
    }, 3000);
    return () => {
      clearTimeout(s1);
      clearTimeout(s2);
      clearTimeout(redirect);
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');

        *, *::before, *::after { box-sizing: border-box; }
        html, body, #root { height: 100%; margin: 0; padding: 0; }

        .wpp-bg {
          font-family: 'Inter', sans-serif;
          min-height: 100dvh;
          min-height: 100vh;
          background: #f5f7f5;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 20px;
        }

        /* ── Card ── */
        .wpp-card {
          background: #fff;
          border-radius: 28px;
          border: 1px solid rgba(37,211,102,0.12);
          box-shadow: 0 2px 40px rgba(37,211,102,0.08), 0 1px 6px rgba(0,0,0,0.04);
          padding: 48px 36px 40px;
          width: 100%;
          max-width: 400px;
          text-align: center;
          animation: fadeUp .5s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Icon ── */
        .wpp-icon-wrap {
          position: relative;
          width: 88px;
          height: 88px;
          margin: 0 auto 32px;
        }

        .ripple-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid rgba(37,211,102,0.35);
          animation: ringPulse 2s ease-out infinite;
        }
        .ripple-ring:nth-child(2) { animation-delay: .6s; }
        .ripple-ring:nth-child(3) { animation-delay: 1.2s; }

        @keyframes ringPulse {
          0%   { transform: scale(1);    opacity: .8; }
          100% { transform: scale(1.75); opacity: 0; }
        }

        .wpp-icon-circle {
          position: absolute;
          inset: 12px;
          background: linear-gradient(145deg, #25d366, #1ab954);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 20px rgba(37,211,102,0.40);
        }

        .wpp-icon-circle i {
          font-size: 34px;
          color: #fff;
          line-height: 1;
        }

        /* ── Text ── */
        .wpp-title {
          font-size: clamp(22px, 6vw, 26px);
          font-weight: 700;
          color: #1a2e23;
          letter-spacing: -0.4px;
          margin: 0 0 8px;
          min-height: 36px;
          transition: opacity .35s ease;
        }

        .wpp-subtitle {
          font-size: clamp(13px, 3.8vw, 15px);
          color: #5a7a6a;
          font-weight: 400;
          line-height: 1.55;
          margin: 0 0 36px;
          min-height: 22px;
          transition: opacity .35s ease;
        }

        /* ── Spinner ── */
        .spinner-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          margin-bottom: 0;
        }

        .spinner {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 3px solid rgba(37,211,102,0.18);
          border-top-color: #25d366;
          animation: spin .8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .connecting-label {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          font-weight: 500;
          color: #25d366;
          letter-spacing: 0.1px;
        }

        .green-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #25d366;
          animation: blink 1.2s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }

        /* ── Progress bar ── */
        .progress-track {
          width: 100%;
          height: 3px;
          background: rgba(37,211,102,0.12);
          border-radius: 99px;
          margin-top: 32px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #25d366, #1ab954);
          border-radius: 99px;
          transition: width 1s ease;
        }

        /* ── Security ── */
        .wpp-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          color: #8aab98;
          font-size: 12px;
          font-weight: 500;
          margin-top: 20px;
        }

        .wpp-security i { font-size: 13px; color: #8aab98; }

        /* ── Footer ── */
        .wpp-footer {
          font-size: 11px;
          color: #b0c8bc;
          text-align: center;
          margin-top: 18px;
          font-weight: 400;
        }
      `}</style>

      <main className="wpp-bg">
        <div style={{ width: "100%", maxWidth: "400px" }}>

          <div className="wpp-card" role="status" aria-live="polite">

            {/* Icon com ripples */}
            <div className="wpp-icon-wrap" aria-hidden="true">
              <span className="ripple-ring" />
              <span className="ripple-ring" />
              <span className="ripple-ring" />
              <div className="wpp-icon-circle">
                <i className="ri-whatsapp-line" />
              </div>
            </div>

            {/* Texto dinâmico */}
            <h1 className="wpp-title">{STEPS[step].label}</h1>
            <p className="wpp-subtitle">{STEPS[step].sub}</p>

            {/* Spinner + label */}
            <div className="spinner-wrap">
              <div className="spinner" aria-label="Carregando" />
              <div className="connecting-label">
                <span className="green-dot" />
                Conectando com a equipe…
              </div>
            </div>

            {/* Barra de progresso */}
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: step === 0 ? "25%" : step === 1 ? "60%" : "90%" }}
              />
            </div>
          </div>

          {/* Indicador de segurança */}
          <div className="wpp-security">
            <i className="ri-lock-line" aria-hidden="true" />
            <span>Redirecionamento seguro</span>
          </div>

          {/* Rodapé */}
          <p className="wpp-footer">
            Superdigitalgram Engajamento © 2026 · Todos os direitos reservados
          </p>

        </div>
      </main>
    </>
  );
}
