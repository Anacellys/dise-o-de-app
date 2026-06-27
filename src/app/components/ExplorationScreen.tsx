import { useState } from "react";
import { ANIMALS, PARKS, QUIZ_OPTIONS } from "./data";

interface Props {
  parkId: string;
  onBack: () => void;
  onResult: (animalId: string, correct: boolean) => void;
  discoveries: string[];
}

const PARK_IMAGES: Record<string, { bg: string; emoji: string; scene: string }> = {
  quetzales: { bg: "linear-gradient(160deg, #1B5E20 0%, #388E3C 60%, #66BB6A 100%)", emoji: "🌿", scene: "Sendero entre neblina y helechos gigantes" },
  baru: { bg: "linear-gradient(160deg, #37474F 0%, #546E7A 40%, #78909C 100%)", emoji: "🌋", scene: "Cima del volcán más alto de Panamá" },
  coiba: { bg: "linear-gradient(160deg, #0D47A1 0%, #1565C0 40%, #29B6F6 100%)", emoji: "🌊", scene: "Aguas cristalinas del Pacífico" },
  metropolitano: { bg: "linear-gradient(160deg, #2E7D32 0%, #388E3C 40%, #81C784 100%)", emoji: "🌳", scene: "Bosque tropical en ciudad" },
  darien: { bg: "linear-gradient(160deg, #E65100 0%, #F57C00 40%, #FFB74D 100%)", emoji: "🦁", scene: "Selva del Darién, la más biodiversa" },
};

export function ExplorationScreen({ parkId, onBack, onResult, discoveries }: Props) {
  const park = PARKS.find(p => p.id === parkId)!;
  const parkAnimals = ANIMALS.filter(a => a.parkId === parkId);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answered, setAnswered] = useState<string | null>(null);
  const [soundPlaying, setSoundPlaying] = useState(false);

  const animal = parkAnimals[currentIdx];
  const options = QUIZ_OPTIONS[animal.id];
  const scene = PARK_IMAGES[parkId] || PARK_IMAGES.metropolitano;

  const handleAnswer = (option: string) => {
    if (answered) return;
    setAnswered(option);
    const correct = option === animal.name;
    setTimeout(() => {
      onResult(animal.id, correct);
    }, 1200);
  };

  const handleSound = () => {
    setSoundPlaying(true);
    setTimeout(() => setSoundPlaying(false), 1500);
  };

  const progress = ((currentIdx) / parkAnimals.length) * 100;

  return (
    <div className="w-full h-full flex flex-col overflow-hidden"
      style={{ background: "#F7F9F4", fontFamily: "Nunito, sans-serif" }}>

      {/* Park scene header */}
      <div className="relative overflow-hidden" style={{ height: 220, background: scene.bg }}>
        {/* Decorative elements */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span style={{ fontSize: 90, opacity: 0.15 }}>{scene.emoji}</span>
        </div>

        {/* Nav */}
        <div className="absolute top-12 left-5 right-5 flex items-center justify-between z-10">
          <button onClick={onBack}
            className="rounded-2xl flex items-center justify-center"
            style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,0.3)", cursor: "pointer" }}>
            <span style={{ fontSize: 18, color: "white" }}>←</span>
          </button>
          <div className="rounded-2xl px-4 py-2 text-center"
            style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)" }}>
            <div style={{ fontSize: 13, color: "white", fontWeight: 800 }}>{park.name}</div>
          </div>
          <div className="rounded-2xl px-3 py-2"
            style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)" }}>
            <span style={{ fontSize: 12, color: "white", fontWeight: 800 }}>{currentIdx + 1}/{parkAnimals.length}</span>
          </div>
        </div>

        <div className="absolute bottom-4 left-5 right-5">
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", fontWeight: 700, marginBottom: 4 }}>{scene.scene}</div>
          {/* Progress bar */}
          <div className="rounded-full overflow-hidden" style={{ height: 6, background: "rgba(255,255,255,0.25)" }}>
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "#FFD54F" }} />
          </div>
        </div>

        {/* Mystery animal silhouette */}
        <div className="absolute bottom-12 right-5 rounded-3xl flex items-center justify-center"
          style={{ width: 80, height: 80, background: "rgba(0,0,0,0.3)", backdropFilter: "blur(4px)", border: "3px solid rgba(255,255,255,0.3)" }}>
          <span style={{ fontSize: 40, filter: answered ? "none" : "brightness(0)" }}>
            {animal.emoji}
          </span>
          {!answered && <div className="absolute inset-0 rounded-3xl" style={{ background: "rgba(0,0,0,0.5)" }} />}
          {!answered && <span className="absolute" style={{ fontSize: 28 }}>❓</span>}
        </div>
      </div>

      {/* Sound button */}
      <div className="px-5 -mt-6 z-10">
        <button onClick={handleSound}
          className="w-full rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{
            height: 56,
            background: soundPlaying ? "linear-gradient(135deg, #1565C0, #42A5F5)" : "linear-gradient(135deg, #3D8B37, #66BB6A)",
            border: "none", cursor: "pointer",
            boxShadow: soundPlaying ? "0 6px 20px rgba(21,101,192,0.5)" : "0 6px 20px rgba(61,139,55,0.4)",
            transition: "all 0.3s",
          }}>
          <span style={{ fontSize: 24 }}>{soundPlaying ? "🔊" : "🔉"}</span>
          <span style={{ fontSize: 16, fontWeight: 900, color: "white" }}>
            {soundPlaying ? `${animal.sound}` : "Escuchar Sonido"}
          </span>
        </button>
      </div>

      {/* Question */}
      <div className="px-5 mt-4">
        <div style={{ fontSize: 17, fontWeight: 900, color: "#1A3A1A", textAlign: "center" }}>
          🤔 ¿Qué animal hizo este sonido?
        </div>
      </div>

      {/* Answer options */}
      <div className="px-5 mt-3 flex flex-col gap-3">
        {options.map((option) => {
          const isSelected = answered === option;
          const isCorrect = option === animal.name;
          let bg = "white";
          let border = "2px solid #E8F5E9";
          let textColor = "#1A3A1A";

          if (answered) {
            if (isCorrect) { bg = "#E8F5E9"; border = "2px solid #3D8B37"; textColor = "#2E7D32"; }
            else if (isSelected) { bg = "#FFEBEE"; border = "2px solid #EF5350"; textColor = "#C62828"; }
          }

          return (
            <button key={option}
              onClick={() => handleAnswer(option)}
              className="w-full rounded-2xl flex items-center gap-4 transition-all active:scale-98"
              style={{ padding: "14px 16px", background: bg, border, cursor: answered ? "default" : "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div className="rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ width: 36, height: 36, background: answered && isCorrect ? "#3D8B37" : answered && isSelected ? "#EF5350" : "#E8F5E9" }}>
                <span style={{ fontSize: 18, color: answered && (isCorrect || isSelected) ? "white" : "#3D8B37", fontWeight: 900 }}>
                  {answered ? (isCorrect ? "✓" : isSelected ? "✗" : "○") : "○"}
                </span>
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: textColor }}>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
