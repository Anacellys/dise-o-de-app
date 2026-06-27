import { useState } from "react";
import { QuetzalMascot } from "./QuetzalMascot";

interface Props {
  onDone: () => void;
}

export function SplashScreen({ onDone }: Props) {
  const [pressed, setPressed] = useState(false);

  const handlePress = () => {
    setPressed(true);
    setTimeout(onDone, 320);
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-between overflow-hidden"
      style={{
        background: "linear-gradient(170deg, #1B5E20 0%, #2E7D32 35%, #388E3C 65%, #43A047 100%)",
        fontFamily: "Nunito, sans-serif",
      }}
    >
      {/* ── Fondo decorativo ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Círculos difusos de luz */}
        <circle cx="60"  cy="160" r="120" fill="#66BB6A" opacity="0.12" />
        <circle cx="330" cy="260" r="100" fill="#A5D6A7" opacity="0.10" />
        <circle cx="195" cy="420" r="180" fill="#81C784" opacity="0.08" />

        {/* Árboles fondo izquierda */}
        <polygon points="20,760 55,640 90,760"  fill="#1A5C1A" opacity="0.55" />
        <polygon points="0,760  30,660 60,760"  fill="#1B5E20" opacity="0.45" />
        <rect x="35" y="750" width="10" height="14" fill="#3E2723" opacity="0.5" />

        {/* Árboles fondo derecha */}
        <polygon points="300,760 335,640 370,760" fill="#1A5C1A" opacity="0.55" />
        <polygon points="330,760 360,670 390,760" fill="#1B5E20" opacity="0.45" />
        <rect x="325" y="750" width="10" height="14" fill="#3E2723" opacity="0.5" />

        {/* Árboles centro-bajo */}
        <polygon points="145,844 185,720 225,844" fill="#145214" opacity="0.50" />
        <polygon points="175,844 210,740 245,844" fill="#1B5E20" opacity="0.40" />

        {/* Suelo */}
        <ellipse cx="195" cy="844" rx="210" ry="28" fill="#145214" opacity="0.6" />

        {/* Estrellas / luciérnagas */}
        {[
          [70,80],[130,50],[250,70],[310,100],[160,130],[340,55],[80,200],[355,190],
          [50,310],[290,280],[120,320],[370,350],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 3 : 2} fill="#FFD54F" opacity={0.5 + (i % 4) * 0.12} />
        ))}
      </svg>

      {/* ── Zona superior: logo + nombre ── */}
      <div className="relative z-10 flex flex-col items-center mt-16 gap-3">
        {/* Icono app */}
        <div
          className="rounded-3xl flex items-center justify-center"
          style={{
            width: 108,
            height: 108,
            background: "rgba(255,255,255,0.14)",
            backdropFilter: "blur(12px)",
            border: "2.5px solid rgba(255,255,255,0.28)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          }}
        >
          <QuetzalMascot size={86} withHat />
        </div>

        {/* Nombre */}
        <div className="text-center mt-1">
          <div
            style={{
              fontSize: 38,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: -0.5,
              textShadow: "0 3px 14px rgba(0,0,0,0.35)",
              lineHeight: 1.1,
            }}
          >
            El Bosque
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: "#FFD54F",
              letterSpacing: -0.5,
              textShadow: "0 3px 14px rgba(0,0,0,0.3)",
              lineHeight: 1.1,
              marginTop: -4,
            }}
          >
            Habla 🌿
          </div>
        </div>

        {/* Subtítulo */}
        <div
          className="rounded-full px-5 py-2 mt-1"
          style={{
            background: "rgba(255,255,255,0.13)",
            backdropFilter: "blur(8px)",
            border: "1.5px solid rgba(255,255,255,0.22)",
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>
            🦜 Descubre la fauna de Panamá
          </span>
        </div>
      </div>

      {/* ── Zona central: mascota grande ── */}
      <div className="relative z-10 flex items-center justify-center" style={{ marginTop: -20 }}>
        <QuetzalMascot size={240} withHat />
        {/* Sombra suave bajo la mascota */}
        <div
          className="absolute bottom-0 rounded-full"
          style={{ width: 140, height: 18, background: "rgba(0,0,0,0.18)", filter: "blur(8px)" }}
        />
      </div>

      {/* ── Zona inferior: botón + branding ── */}
      <div className="relative z-10 flex flex-col items-center gap-4 pb-14 px-8 w-full">

        {/* Botón principal "¡Vamos!" */}
        <button
          onClick={handlePress}
          className="w-full flex items-center justify-center gap-3 transition-all"
          style={{
            height: 64,
            borderRadius: 22,
            background: pressed
              ? "linear-gradient(135deg, #FFB300, #FF8F00)"
              : "linear-gradient(135deg, #FFD54F, #FFB300)",
            border: "none",
            cursor: "pointer",
            boxShadow: pressed
              ? "0 2px 10px rgba(255,179,0,0.4)"
              : "0 8px 28px rgba(255,179,0,0.55)",
            transform: pressed ? "scale(0.97)" : "scale(1)",
            transition: "all 0.18s cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <span style={{ fontSize: 28 }}>🌟</span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#1A3A1A",
              letterSpacing: 0.3,
            }}
          >
            ¡Vamos!
          </span>
          <span style={{ fontSize: 22 }}>🚀</span>
        </button>

        {/* Indicador Android home */}
        <div
          className="rounded-full mt-2"
          style={{ width: 130, height: 5, background: "rgba(255,255,255,0.25)" }}
        />

        {/* Branding */}
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "rgba(255,255,255,0.45)",
            letterSpacing: 0.5,
          }}
        >
          Turismo Ecológico Panameño 🇵🇦
        </div>
      </div>
    </div>
  );
}
