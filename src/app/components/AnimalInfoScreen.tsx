import { ANIMALS } from "./data";

interface Props {
  animalId: string;
  onBack: () => void;
  onContinue: () => void;
}

const ANIMAL_COLORS: Record<string, string> = {
  quetzal: "linear-gradient(135deg, #1B5E20, #43A047)",
  "aguila-arpía": "linear-gradient(135deg, #4E342E, #8D6E63)",
  jaguar: "linear-gradient(135deg, #E65100, #FF8F00)",
  nutria: "linear-gradient(135deg, #0D47A1, #42A5F5)",
  tortuga: "linear-gradient(135deg, #1B5E20, #66BB6A)",
  tapir: "linear-gradient(135deg, #37474F, #78909C)",
  "mono-aullador": "linear-gradient(135deg, #4E342E, #A1887F)",
  tucan: "linear-gradient(135deg, #E65100, #FFB74D)",
};

const ANIMAL_STATS: Record<string, { weight: string; size: string; diet: string; status: string }> = {
  quetzal: { weight: "180-230 g", size: "36-40 cm", diet: "Frutas e insectos", status: "En peligro" },
  "aguila-arpía": { weight: "4-9 kg", size: "86-107 cm", diet: "Mamíferos medianos", status: "Vulnerable" },
  jaguar: { weight: "56-96 kg", size: "112-185 cm", diet: "Carnívoro", status: "Casi amenazado" },
  nutria: { weight: "14-45 kg", size: "90-150 cm", diet: "Peces y mariscos", status: "En peligro" },
  tortuga: { weight: "68-190 kg", size: "100-120 cm", diet: "Herbívora marina", status: "En peligro" },
  tapir: { weight: "150-300 kg", size: "180-250 cm", diet: "Hojas y frutas", status: "Vulnerable" },
  "mono-aullador": { weight: "5-9 kg", size: "56-91 cm", diet: "Hojas y frutas", status: "Preocupación menor" },
  tucan: { weight: "500-860 g", size: "55-65 cm", diet: "Frutas e insectos", status: "Preocupación menor" },
};

export function AnimalInfoScreen({ animalId, onBack, onContinue }: Props) {
  const animal = ANIMALS.find(a => a.id === animalId)!;
  const gradient = ANIMAL_COLORS[animalId] || "linear-gradient(135deg, #3D8B37, #66BB6A)";
  const stats = ANIMAL_STATS[animalId];

  return (
    <div className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: "#F7F9F4", fontFamily: "Nunito, sans-serif" }}>

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ height: 260, background: gradient }}>
        {/* Decorative bg */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0.15 }}>
          <span style={{ fontSize: 160 }}>{animal.emoji}</span>
        </div>

        {/* Back button */}
        <button onClick={onBack}
          className="absolute top-12 left-5 rounded-2xl flex items-center justify-center"
          style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,0.4)", cursor: "pointer" }}>
          <span style={{ fontSize: 18, color: "white" }}>←</span>
        </button>

        {/* Animal emoji main */}
        <div className="absolute bottom-0 right-6 flex items-end justify-center"
          style={{ fontSize: 110, lineHeight: 1 }}>
          {animal.emoji}
        </div>

        {/* Name badge */}
        <div className="absolute bottom-6 left-5">
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 800 }}>🦎 ANIMAL DESCUBIERTO</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "white", lineHeight: 1.1 }}>{animal.name}</div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4"
        style={{ scrollbarWidth: "none" }}>

        {/* Location */}
        <div className="rounded-2xl p-4 flex items-center gap-3"
          style={{ background: "white", border: "2px solid #E8F5E9" }}>
          <div className="rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ width: 44, height: 44, background: "#E8F5E9", fontSize: 22 }}>
            📍
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#5A7A5A", fontWeight: 700 }}>UBICACIÓN EN PANAMÁ</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#1A3A1A" }}>{animal.park}</div>
          </div>
        </div>

        {/* Fun fact */}
        <div className="rounded-2xl p-4"
          style={{ background: "linear-gradient(135deg, #E8F5E9, #F1F8E9)", border: "2px solid #C8E6C9" }}>
          <div style={{ fontSize: 12, color: "#5A7A5A", fontWeight: 800, marginBottom: 6 }}>🌟 DATO CURIOSO</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1A3A1A", lineHeight: 1.5 }}>{animal.fact}</div>
        </div>

        {/* Stats */}
        {stats && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#5A7A5A", marginBottom: 8 }}>📊 FICHA TÉCNICA</div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Peso", val: stats.weight, icon: "⚖️" },
                { label: "Tamaño", val: stats.size, icon: "📏" },
                { label: "Alimentación", val: stats.diet, icon: "🍃" },
                { label: "Estado", val: stats.status, icon: "🛡️" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl p-3"
                  style={{ background: "white", border: "2px solid #E8F5E9" }}>
                  <div style={{ fontSize: 18 }}>{s.icon}</div>
                  <div style={{ fontSize: 11, color: "#5A7A5A", fontWeight: 700 }}>{s.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#1A3A1A" }}>{s.val}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sound button */}
        <button className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ height: 52, background: "#E8F5E9", border: "2px solid #3D8B37", cursor: "pointer" }}>
          <span style={{ fontSize: 22 }}>🔊</span>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#2E7D32" }}>Escuchar sonido del {animal.name}</span>
        </button>

        {/* Continue */}
        <button onClick={onContinue}
          className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ height: 58, background: "linear-gradient(135deg, #3D8B37, #1B5E20)", border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(61,139,55,0.4)" }}>
          <span style={{ fontSize: 22 }}>🗺️</span>
          <span style={{ fontSize: 17, fontWeight: 900, color: "white" }}>Continuar Explorando</span>
        </button>
      </div>
    </div>
  );
}
