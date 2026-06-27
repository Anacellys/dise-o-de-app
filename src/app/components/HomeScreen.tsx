import { QuetzalMascot } from "./QuetzalMascot";
import { ANIMALS } from "./data";

interface Props {
  onStart: () => void;
  onCollection: () => void;
  discoveries: string[];
}

export function HomeScreen({ onStart, onCollection, discoveries }: Props) {
  const total = ANIMALS.length;
  const found = discoveries.length;
  const pct = Math.round((found / total) * 100);

  return (
    <div className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: "linear-gradient(180deg, #E8F5E9 0%, #F7F9F4 60%)", fontFamily: "Nunito, sans-serif" }}>

      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-12 pb-2">
        <div>
          <div style={{ fontSize: 13, color: "#5A7A5A", fontWeight: 700 }}>¡Hola, Explorador!</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#1A3A1A" }}>El Bosque Habla 🌿</div>
        </div>
        <div className="rounded-2xl flex items-center justify-center"
          style={{ width: 44, height: 44, background: "#3D8B37", cursor: "pointer" }}
          onClick={onCollection}>
          <span style={{ fontSize: 22 }}>🏆</span>
        </div>
      </div>

      {/* Hero illustration */}
      <div className="relative mx-5 mt-3 rounded-3xl overflow-hidden flex items-end justify-between"
        style={{ height: 220, background: "linear-gradient(135deg, #2E7D32 0%, #43A047 50%, #66BB6A 100%)" }}>

        {/* Decorative leaves */}
        <div className="absolute top-3 left-3" style={{ fontSize: 32, opacity: 0.3 }}>🍃</div>
        <div className="absolute top-8 right-8" style={{ fontSize: 24, opacity: 0.25 }}>🌿</div>
        <div className="absolute bottom-20 left-8" style={{ fontSize: 20, opacity: 0.2 }}>🌱</div>

        {/* Text area */}
        <div className="p-6 z-10">
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>¡Aventura te espera!</div>
          <div style={{ fontSize: 22, color: "white", fontWeight: 900, lineHeight: 1.2, maxWidth: 160 }}>
            Explora los parques de Panamá
          </div>
          <div className="mt-3" style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", fontWeight: 600 }}>
            5 parques • {total} animales
          </div>
        </div>

        {/* Mascot */}
        <div className="absolute right-0 bottom-0">
          <QuetzalMascot size={150} withHat />
        </div>
      </div>

      {/* Progress card */}
      <div className="mx-5 mt-4 rounded-3xl p-4"
        style={{ background: "white", border: "2px solid #E8F5E9", boxShadow: "0 4px 20px rgba(61,139,55,0.1)" }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div style={{ fontSize: 13, color: "#5A7A5A", fontWeight: 700 }}>Mi progreso</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#1A3A1A" }}>{found} de {total} animales</div>
          </div>
          <div className="rounded-2xl flex flex-col items-center justify-center"
            style={{ width: 56, height: 56, background: "#E8F5E9" }}>
            <div style={{ fontSize: 20 }}>🌟</div>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#3D8B37" }}>{pct}%</div>
          </div>
        </div>
        <div className="rounded-full overflow-hidden" style={{ height: 10, background: "#E8F5E9" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: "linear-gradient(90deg, #3D8B37, #66BB6A)" }} />
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {["Explorador Novato", "Guardián del Bosque", "Maestro Naturalista"].map((badge, i) => (
            <div key={badge} className="rounded-full px-3 py-1 flex items-center gap-1"
              style={{ background: i === 0 ? "#E8F5E9" : "#F5F5F5", border: `1.5px solid ${i === 0 ? "#3D8B37" : "#E0E0E0"}` }}>
              <span style={{ fontSize: 12 }}>{i === 0 ? "✅" : "🔒"}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: i === 0 ? "#2E7D32" : "#9E9E9E" }}>{badge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="mx-5 mt-4 flex flex-col gap-3">
        <button onClick={onStart}
          className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ height: 60, background: "linear-gradient(135deg, #3D8B37, #1B5E20)", border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(61,139,55,0.4)" }}>
          <span style={{ fontSize: 24 }}>🗺️</span>
          <span style={{ fontSize: 18, fontWeight: 900, color: "white" }}>Comenzar Aventura</span>
        </button>

        <button onClick={onCollection}
          className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ height: 52, background: "white", border: "2px solid #3D8B37", cursor: "pointer" }}>
          <span style={{ fontSize: 22 }}>📖</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: "#3D8B37" }}>Mi Colección</span>
        </button>
      </div>

      {/* Quick facts */}
      <div className="mx-5 mt-4 flex gap-3">
        {[
          { icon: "🦜", label: "Fauna única", val: "1,000+" },
          { icon: "🌳", label: "Parques", val: "5" },
          { icon: "🌊", label: "Ecosistemas", val: "3" },
        ].map((stat) => (
          <div key={stat.label} className="flex-1 rounded-2xl p-3 text-center"
            style={{ background: "white", border: "1.5px solid #E8F5E9" }}>
            <div style={{ fontSize: 20 }}>{stat.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 900, color: "#1A3A1A" }}>{stat.val}</div>
            <div style={{ fontSize: 10, color: "#5A7A5A", fontWeight: 700 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
