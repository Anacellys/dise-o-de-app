import { ANIMALS, PARKS } from "./data";

interface Props {
  onBack: () => void;
  discoveries: string[];
  points: number;
  onAnimalInfo: (id: string) => void;
}

const BADGES = [
  { id: "novato", name: "Explorador Novato", icon: "🌱", req: 1, desc: "Descubre tu primer animal" },
  { id: "aventurero", name: "Aventurero", icon: "🎒", req: 3, desc: "Descubre 3 animales" },
  { id: "guardian", name: "Guardián del Bosque", icon: "🌿", req: 5, desc: "Descubre 5 animales" },
  { id: "maestro", name: "Maestro Naturalista", icon: "🏆", req: 8, desc: "Descubre todos los animales" },
];

export function CollectionScreen({ onBack, discoveries, points, onAnimalInfo }: Props) {
  const found = discoveries.length;
  const total = ANIMALS.length;
  const pct = Math.round((found / total) * 100);

  return (
    <div className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: "#F7F9F4", fontFamily: "Nunito, sans-serif" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1B5E20, #388E3C)", paddingTop: 48, paddingBottom: 20, paddingInline: 20 }}>
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack}
            className="rounded-2xl flex items-center justify-center"
            style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", cursor: "pointer", border: "1.5px solid rgba(255,255,255,0.3)" }}>
            <span style={{ fontSize: 18, color: "white" }}>←</span>
          </button>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "white" }}>Mi Colección</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>Álbum del Explorador 📖</div>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-3">
          {[
            { label: "Animales", val: `${found}/${total}`, icon: "🦜" },
            { label: "Puntos", val: points, icon: "⭐" },
            { label: "Parques", val: PARKS.filter(p => p.animals.some(a => discoveries.includes(a))).length, icon: "🗺️" },
          ].map((s) => (
            <div key={s.label} className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
              <div style={{ fontSize: 18 }}>{s.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "white" }}>{s.val}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mt-3">
          <div className="flex justify-between mb-1">
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>Progreso total</span>
            <span style={{ fontSize: 11, color: "#FFD54F", fontWeight: 900 }}>{pct}%</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: 8, background: "rgba(255,255,255,0.2)" }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${pct}%`, background: "#FFD54F" }} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-6" style={{ scrollbarWidth: "none" }}>

        {/* Badges */}
        <div className="px-5 pt-4 pb-2">
          <div style={{ fontSize: 14, fontWeight: 800, color: "#5A7A5A" }}>🏅 INSIGNIAS</div>
        </div>
        <div className="flex gap-3 px-5 pb-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {BADGES.map((badge) => {
            const earned = found >= badge.req;
            return (
              <div key={badge.id} className="flex-shrink-0 rounded-2xl flex flex-col items-center gap-2 p-3"
                style={{ width: 100, background: earned ? "white" : "#F5F5F5", border: `2px solid ${earned ? "#3D8B37" : "#E0E0E0"}`, boxShadow: earned ? "0 4px 16px rgba(61,139,55,0.15)" : "none" }}>
                <div className="rounded-2xl flex items-center justify-center"
                  style={{ width: 44, height: 44, background: earned ? "#E8F5E9" : "#EEEEEE", fontSize: 24, filter: earned ? "none" : "grayscale(100%)" }}>
                  {badge.icon}
                </div>
                <div style={{ fontSize: 10, fontWeight: 800, color: earned ? "#1A3A1A" : "#9E9E9E", textAlign: "center", lineHeight: 1.2 }}>{badge.name}</div>
                {!earned && <div style={{ fontSize: 9, color: "#BDBDBD", textAlign: "center" }}>🔒 {badge.req} animales</div>}
                {earned && <div style={{ fontSize: 9, color: "#3D8B37", fontWeight: 800 }}>✅ ¡Logrado!</div>}
              </div>
            );
          })}
        </div>

        {/* Animals by park */}
        {PARKS.map((park) => {
          const parkAnimals = ANIMALS.filter(a => a.parkId === park.id);
          return (
            <div key={park.id} className="px-5 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span style={{ fontSize: 18 }}>{park.emoji}</span>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#1A3A1A" }}>{park.name}</div>
                <div className="ml-auto rounded-full px-2 py-0.5"
                  style={{ background: park.bgColor, fontSize: 11, fontWeight: 800, color: park.color }}>
                  {parkAnimals.filter(a => discoveries.includes(a.id)).length}/{parkAnimals.length}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {parkAnimals.map((animal) => {
                  const isDiscovered = discoveries.includes(animal.id);
                  return (
                    <button key={animal.id}
                      onClick={() => isDiscovered && onAnimalInfo(animal.id)}
                      className="rounded-2xl overflow-hidden text-left transition-all active:scale-95"
                      style={{ background: "white", border: `2px solid ${isDiscovered ? park.color : "#E8F5E9"}`, cursor: isDiscovered ? "pointer" : "default", boxShadow: isDiscovered ? `0 4px 16px ${park.color}25` : "none" }}>
                      <div className="flex items-center justify-center py-4"
                        style={{ background: isDiscovered ? park.bgColor : "#F5F5F5", fontSize: 44, filter: isDiscovered ? "none" : "grayscale(100%) brightness(0.6)" }}>
                        {isDiscovered ? animal.emoji : "❓"}
                      </div>
                      <div className="p-2">
                        <div style={{ fontSize: 12, fontWeight: 800, color: isDiscovered ? "#1A3A1A" : "#9E9E9E" }}>
                          {isDiscovered ? animal.name : "???"}
                        </div>
                        {isDiscovered
                          ? <div style={{ fontSize: 10, color: "#5A7A5A", fontWeight: 700 }}>📍 {park.region}</div>
                          : <div style={{ fontSize: 10, color: "#BDBDBD", fontWeight: 700 }}>🔒 Por descubrir</div>
                        }
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
