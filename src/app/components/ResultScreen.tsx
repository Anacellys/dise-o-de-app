import { ANIMALS } from "./data";

interface Props {
  animalId: string;
  correct: boolean;
  points: number;
  onContinue: () => void;
  onInfo: (animalId: string) => void;
}

export function ResultScreen({ animalId, correct, points, onContinue, onInfo }: Props) {
  const animal = ANIMALS.find(a => a.id === animalId)!;

  return (
    <div className="w-full h-full flex flex-col items-center overflow-hidden"
      style={{ fontFamily: "Nunito, sans-serif", background: correct ? "linear-gradient(160deg, #E8F5E9 0%, #F7F9F4 100%)" : "linear-gradient(160deg, #FFF8E1 0%, #F7F9F4 100%)" }}>

      {/* Confetti-like decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {correct && [...Array(16)].map((_, i) => (
          <div key={i} className="absolute rounded-full"
            style={{
              width: 8 + Math.random() * 12,
              height: 8 + Math.random() * 12,
              background: ["#FFD54F", "#81C784", "#64B5F6", "#EF9A9A", "#CE93D8"][i % 5],
              top: `${Math.random() * 40}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.7,
              transform: `rotate(${Math.random() * 360}deg)`,
            }} />
        ))}
      </div>

      {/* Result emoji */}
      <div className="mt-16 flex flex-col items-center gap-3 z-10">
        <div className="rounded-full flex items-center justify-center"
          style={{ width: 90, height: 90, background: correct ? "#E8F5E9" : "#FFF8E1", fontSize: 52 }}>
          {correct ? "🎉" : "💪"}
        </div>

        <div style={{ fontSize: 28, fontWeight: 900, color: correct ? "#2E7D32" : "#F57F17", textAlign: "center" }}>
          {correct ? "¡Excelente!" : "¡Casi lo logras!"}
        </div>
        <div style={{ fontSize: 15, color: "#5A7A5A", fontWeight: 700, textAlign: "center", paddingInline: 32 }}>
          {correct
            ? `¡Descubriste al ${animal.name}! Eres un gran explorador.`
            : `Era el ${animal.name}. ¡Sigue intentando, explorador!`}
        </div>
      </div>

      {/* Animal card */}
      <div className="mx-5 mt-6 rounded-3xl overflow-hidden w-full max-w-sm z-10"
        style={{ background: "white", border: "3px solid #E8F5E9", boxShadow: "0 8px 32px rgba(61,139,55,0.15)" }}>
        <div className="flex items-center justify-center py-8"
          style={{ background: "linear-gradient(135deg, #E8F5E9, #F1F8E9)", fontSize: 90 }}>
          {animal.emoji}
        </div>
        <div className="p-4">
          <div style={{ fontSize: 20, fontWeight: 900, color: "#1A3A1A" }}>{animal.name}</div>
          <div style={{ fontSize: 13, color: "#5A7A5A", fontWeight: 700 }}>📍 {animal.park}</div>
        </div>
      </div>

      {/* Points */}
      <div className="mt-4 flex items-center gap-3 z-10">
        <div className="rounded-2xl flex items-center gap-2 px-5 py-3"
          style={{ background: "#FFD54F", boxShadow: "0 4px 16px rgba(255,213,79,0.4)" }}>
          <span style={{ fontSize: 22 }}>⭐</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: "#1A3A1A" }}>+{correct ? 50 : 10} puntos</span>
        </div>
        <div className="rounded-2xl px-5 py-3"
          style={{ background: "#E8F5E9", border: "2px solid #3D8B37" }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: "#2E7D32" }}>Total: {points + (correct ? 50 : 10)} ⭐</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="mx-5 mt-6 w-full max-w-sm flex flex-col gap-3 px-5 z-10">
        <button onClick={onContinue}
          className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ height: 58, background: "linear-gradient(135deg, #3D8B37, #1B5E20)", border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(61,139,55,0.4)" }}>
          <span style={{ fontSize: 22 }}>🗺️</span>
          <span style={{ fontSize: 17, fontWeight: 900, color: "white" }}>Continuar Explorando</span>
        </button>

        <button onClick={() => onInfo(animal.id)}
          className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ height: 50, background: "white", border: "2px solid #3D8B37", cursor: "pointer" }}>
          <span style={{ fontSize: 18 }}>📚</span>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#3D8B37" }}>Conocer más</span>
        </button>
      </div>
    </div>
  );
}
